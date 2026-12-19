export class SeatReservation {
  private seats: { seat: string; name: string }[] = [];
  reserve(seat: string, name: string): void {
    if (this.seats.some((x) => x.seat === seat)) {
      throw new Error(`予約済みです: ${seat}`);
    }
    this.seats.push({ seat, name });
  }
  cancel(seat: string): void {
    this.seats = this.seats.filter((x) => x.seat !== seat);
  }
  seatsOf(name: string): string[] {
    return this.seats.filter((x) => x.name === name).map((x) => x.seat);
  }

  move(from: string, to: string): boolean {
    const row = this.seats.find((x) => x.seat === from);
    if (row === undefined || this.seats.some((x) => x.seat === to)) {
      return false;
    }
    row.seat = to;
    return true;
  }
}
