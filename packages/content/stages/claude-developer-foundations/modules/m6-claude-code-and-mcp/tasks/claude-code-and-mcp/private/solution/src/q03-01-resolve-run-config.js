export function resolveRunConfig({ env, settings, promptVersion }) {
  const model =
    env === "development" ? settings.modelAlias : settings.pinnedModelId;
  return { model, record: { env, model, promptVersion } };
}
