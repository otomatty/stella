import { describe, expect, it, vi } from "vitest";
import { retireLegacyWebWorker } from "./legacy-web-retire.js";

const account = "a".repeat(32);
const token = "test-token";
const url = `https://api.cloudflare.com/client/v4/accounts/${account}/workers/scripts/stella-web`;

describe("retire the legacy web Worker", () => {
  it("only sends DELETE to the fixed stella-web script URL", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ success: true }));
    const timeout = vi.spyOn(AbortSignal, "timeout");
    try {
      await expect(retireLegacyWebWorker(account, token, fetcher)).resolves.toBe("deleted");
      expect(fetcher).toHaveBeenCalledExactlyOnceWith(url, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
        signal: expect.any(AbortSignal),
        redirect: "error",
      });
      expect(timeout).toHaveBeenCalledExactlyOnceWith(30_000);
    } finally {
      timeout.mockRestore();
    }
  });

  it.each([
    [204, "deleted"],
    [404, "absent"],
  ])("returns the expected result for HTTP %i", async (status, result) => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status }));
    await expect(retireLegacyWebWorker(account, token, fetcher)).resolves.toBe(result);
    expect(fetcher).toHaveBeenCalledExactlyOnceWith(
      url,
      expect.objectContaining({ method: "DELETE" }),
    );
  });

  it.each([200, 403, 409, 502])("rejects an unsuccessful response at HTTP %i", async (status) => {
    const response = Response.json({ success: false, private: token }, { status });
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(response);
    await expect(retireLegacyWebWorker(account, token, fetcher)).rejects.toThrow(
      new Error(`Legacy web Worker deletion failed: HTTP ${status}`),
    );
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("does not expose fetch errors", async () => {
    const fetcher = vi.fn<typeof fetch>().mockRejectedValue(new Error(`private ${token}`));
    await expect(retireLegacyWebWorker(account, token, fetcher)).rejects.toThrow(
      new Error("Legacy web Worker deletion failed (network or timeout)"),
    );
  });

  it.each([
    ["", token],
    ["g".repeat(32), token],
    ["../other-account", token],
    [account, ""],
    [account, "  "],
  ])("rejects invalid credentials before fetching (%#)", async (accountId, apiToken) => {
    const fetcher = vi.fn<typeof fetch>();
    await expect(retireLegacyWebWorker(accountId, apiToken, fetcher)).rejects.toThrow(
      "Cloudflare account and API token are required",
    );
    expect(fetcher).not.toHaveBeenCalled();
  });
});
