export type Submission<T> = {
  id: string;
  receivedAt: string;
  data: T;
};

/**
 * In-memory store so form submissions are visible (GET /api/contact in dev)
 * and nothing throws with zero setup. Swap for a real table (DynamoDB, RDS,
 * etc.) before going to production — data here does not survive a restart.
 */
export class SubmissionStore<T> {
  private submissions: Submission<T>[] = [];

  add(data: T): Submission<T> {
    const submission: Submission<T> = {
      id: crypto.randomUUID(),
      receivedAt: new Date().toISOString(),
      data,
    };
    this.submissions.push(submission);
    return submission;
  }

  list(): Submission<T>[] {
    return this.submissions;
  }
}
