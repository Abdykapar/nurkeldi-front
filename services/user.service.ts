// write here auth services like login, logout, register, etc.
import { RequestResponse } from "./apartment.service";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface Permission {
  id: string;
  name: string;
  codename: string;
  value: boolean;
}

export interface RoleInterface {
  id: string;
  name?: string;
  permissions: Permission[];
}

export interface UserInterface {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  role: RoleInterface;
  status: string;
  username: string;
  profile_picture: {
    id: string;
    file: string;
  } | null;
}

export interface PaymentSchedule {
  status: string;
  payment_date: string;
  amount_income: number;
  amount_expense: number;
}

interface CInterface {
  full_name: string;
  deal_number: string;
  real_estate_object: string;
  phone_numbers: string[];
  manager: string;
  square_meters: number;
  monthly_payment: number;
  total_amount: number;
  paid_amount: number;
  completion_date: string;
  payment_schedules: PaymentSchedule[];
  payment_status: string;
  overdue_status_count: number;
  payment_frequency: string;
  email: string;
  id: string;
  // Referenced by ProfileInfo.tsx but not confirmed on the real API response -
  // kept optional pending verification (see review notes).
  paid?: number;
  totalCost?: number;
  paymentCode?: string;
  data_source?: { name?: string };
}

export interface ClientWithUser extends CInterface {
  user: UserInterface;
}

export interface ClientInterface extends CInterface {
  user: string;
}

export async function usersList(params?: object): Promise<RequestResponse<UserInterface>> {
  return apiFetch(`accounts/${params ? ObjectToQueryString(params) : ""}`);
}

export async function clientList(params: object): Promise<RequestResponse<ClientInterface>> {
  return apiFetch(`accounts/clients/${params ? ObjectToQueryString(params) : ""}`);
}

export async function getClient(id: string): Promise<ClientWithUser> {
  return apiFetch(`accounts/clients/${id}/`);
}

export async function accountStatus(): Promise<unknown> {
  return apiFetch(`accounts/status-counts/`);
}

export async function getUser(id: string): Promise<UserInterface> {
  return apiFetch(`accounts/${id}/`);
}

export async function paymentSchedule(): Promise<UserInterface> {
  return apiFetch(`accounts/payment-schedule/`);
}
