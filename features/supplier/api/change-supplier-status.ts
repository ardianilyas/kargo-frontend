import { api } from "@/shared/api/axios";
import { ApiResponse } from "@/shared/types/api-response.type";
import { Supplier } from "../types/supplier.type";

interface ChangeSupplierStatusPayload {
  isActive: boolean;
}

export const changeSupplierStatus = async (
  id: string,
  payload: ChangeSupplierStatusPayload
) => {
  const { data } = await api.patch<ApiResponse<Supplier>>(
    `/suppliers/${id}/status`,
    payload
  );

  return data.data;
};
