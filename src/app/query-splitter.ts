export class QuerySplitter {
  public split(query: string, delimiter = '\n\n\n\n\n'): string[] {
    if (!query) {
      return [];
    }
    return query.split(delimiter).map((part) => part.trim());
  }
}
