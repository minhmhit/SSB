export interface StudentProfileDTO {
  id: string | number;
  name: string;
  email?: string;
}

export interface StudentScheduleDTO {
  id: string | number;
  date?: string;
  routeId?: string | number;
}


