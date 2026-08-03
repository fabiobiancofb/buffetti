export interface PageTitle {
  title: string;
  href?: string;
}

export interface PageStateType {
  titles: PageTitle[];
  setTitle: (titles: PageTitle[]) => void;
}
