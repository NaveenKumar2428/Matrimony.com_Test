export interface User {
  id: string;
  name: string;
  email?: string;
  source: 'REST' | 'GraphQL';
}