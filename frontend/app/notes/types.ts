export type Note = {
  id: number;
  title: string;
  body: string;
  done: boolean;
  createdAt: string;
  updatedAt: string;
};

export type NotesResponse = {
  data: Note[];
  totalCount: number;
  page: number;
  limit: number;
};

export type FormState = {
  error: string | null;
  title: string;
  body: string;
};
