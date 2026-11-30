'use client';

import { useLocalStore } from '@/hooks/use-local-store';
import type { Role } from '@/types/user';

export const ROLE_REQUESTS_KEY = 'agent-platform:role-requests';

export type RoleRequestStatus = 'pending' | 'approved' | 'rejected';

export type RoleRequest = {
  id: string;
  userId: string;
  name: string;
  email: string;
  currentRole: Role;
  requestedRole: Role;
  note: string;
  status: RoleRequestStatus;
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
};

export type NewRoleRequest = Pick<
  RoleRequest,
  'userId' | 'name' | 'email' | 'currentRole' | 'requestedRole' | 'note'
>;

const EMPTY: RoleRequest[] = [];

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Role requests are stored per browser (localStorage) so the flow works without
 * a backend endpoint. The admin approval panel reads the same key.
 */
export function useRoleRequests() {
  const [requests, setRequests] = useLocalStore<RoleRequest[]>(ROLE_REQUESTS_KEY, EMPTY);

  const pendingOf = (userId: string) =>
    requests.find((request) => request.userId === userId && request.status === 'pending');

  const submit = (input: NewRoleRequest): RoleRequest | null => {
    const existing = pendingOf(input.userId);
    if (existing) return existing;

    const request: RoleRequest = {
      ...input,
      id: newId(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setRequests([request, ...requests]);
    return request;
  };

  const resolve = (id: string, status: RoleRequest['status'], resolvedBy: string) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === id
          ? { ...request, status, resolvedAt: new Date().toISOString(), resolvedBy }
          : request,
      ),
    );
  };

  return {
    requests,
    pendingCount: requests.filter((request) => request.status === 'pending').length,
    pendingFor: pendingOf,
    submit,
    resolve,
  };
}
