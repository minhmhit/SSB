export interface DriverProfileDTO {
  id: string | number;
  name: string;
  email?: string;
  phone?: string;
}

export interface DriverScheduleDTO {
  id: string | number;
  date?: string;
  routeId?: string | number;
}

export interface DriverSessionDTO {
  id: string | number;
  startedAt?: string;
  endedAt?: string | null;
  active?: boolean;
}

export interface DriverStudentDTO {
  id: string | number;
  name: string;
  status?: string;
}


