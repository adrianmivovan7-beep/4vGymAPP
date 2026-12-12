export interface Monitor {
  id: number;
  name: string;
  email: string;
  phone: string;
  photo?: string | null;
}

export type MonitorData = Omit<Monitor, 'id'>;
