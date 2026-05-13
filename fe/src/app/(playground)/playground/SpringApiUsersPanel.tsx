"use client";

import { useState } from "react";
import {
  useCreateUser,
  useDeleteUser,
  useUpdateUser,
  useUserList,
} from "@//shared/api/hooks/useUsers";
import { env } from "@//lib/env";
import { Button } from "@//shared/ui/Button";
import { Card } from "@//shared/ui/Card";
import { Input } from "@//shared/ui/Input";
import { Table, TBody, TCell, THeader, TRow } from "@//shared/ui/Table";
import { Title } from "@//shared/ui/Title";
import { Pagination } from "@//shared/ui/Pagination";
import { toast } from "@//shared/ui/Toast";
import type { SpringUserResponse } from "@//shared/types";

export function SpringApiUsersPanel() {
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const { data, isLoading, isError, error, refetch } = useUserList(
    page,
    pageSize,
  );

  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  const [newUser, setNewUser] = useState({
    userId: "",
    userPw: "",
    userName: "",
    userEmail: "",
  });

  const [editing, setEditing] = useState<{
    id: number;
    userName: string;
    userEmail: string;
  } | null>(null);

  const apiBase = env.apiUrl ?? "(NEXT_PUBLIC_API_URL 미설정)";

  const startEdit = (u: SpringUserResponse) => {
    setEditing({
      id: u.id,
      userName: u.userName,
      userEmail: u.userEmail,
    });
  };

  const cancelEdit = () => setEditing(null);

  return (
    <Card size="md" className="space-y-6">
      <div className="space-y-1">
        <Title.Section color="purple">Spring API · Users</Title.Section>
        <p className="text-sm text-gray-500 font-mono break-all">{apiBase}</p>
      </div>

      {isError && (
        <p className="text-sm text-red-600">
          {(error as Error).message}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="ml-2"
            onClick={() => void refetch()}
          >
            다시 시도
          </Button>
        </p>
      )}

      <div className="border border-gray-100 rounded-lg p-4 space-y-3 bg-white">
        <Title.Label>새 사용자 (POST /users)</Title.Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="userId"
            value={newUser.userId}
            onChange={(e) =>
              setNewUser((s) => ({ ...s, userId: e.target.value }))
            }
            placeholder="login id"
          />
          <Input
            label="userPw"
            type="password"
            value={newUser.userPw}
            onChange={(e) =>
              setNewUser((s) => ({ ...s, userPw: e.target.value }))
            }
            placeholder="password"
          />
          <Input
            label="userName"
            value={newUser.userName}
            onChange={(e) =>
              setNewUser((s) => ({ ...s, userName: e.target.value }))
            }
          />
          <Input
            label="userEmail"
            type="email"
            value={newUser.userEmail}
            onChange={(e) =>
              setNewUser((s) => ({ ...s, userEmail: e.target.value }))
            }
          />
        </div>
        <Button
          type="button"
          size="sm"
          disabled={createUser.isPending}
          onClick={() => {
            createUser.mutate(newUser, {
              onSuccess: () => {
                toast.success("사용자가 생성되었습니다.");
                setNewUser({
                  userId: "",
                  userPw: "",
                  userName: "",
                  userEmail: "",
                });
              },
              onError: (err) => toast.error(err.message),
            });
          }}
        >
          생성
        </Button>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-100">
        {isLoading ? (
          <p className="p-4 text-sm text-gray-500">불러오는 중…</p>
        ) : (
          <Table>
            <THeader>
              <TRow>
                <TCell isHeader>id</TCell>
                <TCell isHeader>userId</TCell>
                <TCell isHeader>userName</TCell>
                <TCell isHeader>userEmail</TCell>
                <TCell isHeader className="w-[200px]">
                  actions
                </TCell>
              </TRow>
            </THeader>
            <TBody>
              {data?.content.map((u) => (
                <TRow key={u.id}>
                  <TCell>{u.id}</TCell>
                  <TCell>{u.userId}</TCell>
                  <TCell>
                    {editing?.id === u.id ? (
                      <Input
                        value={editing.userName}
                        onChange={(e) =>
                          setEditing((s) =>
                            s ? { ...s, userName: e.target.value } : s,
                          )
                        }
                        className="max-w-[160px]"
                      />
                    ) : (
                      u.userName
                    )}
                  </TCell>
                  <TCell>
                    {editing?.id === u.id ? (
                      <Input
                        type="email"
                        value={editing.userEmail}
                        onChange={(e) =>
                          setEditing((s) =>
                            s ? { ...s, userEmail: e.target.value } : s,
                          )
                        }
                        className="max-w-[220px]"
                      />
                    ) : (
                      u.userEmail
                    )}
                  </TCell>
                  <TCell>
                    <div className="flex flex-wrap gap-2">
                      {editing?.id === u.id ? (
                        <>
                          <Button
                            type="button"
                            size="sm"
                            variant="primary"
                            disabled={updateUser.isPending}
                            onClick={() => {
                              if (!editing) return;
                              updateUser.mutate(
                                {
                                  id: editing.id,
                                  body: {
                                    userName: editing.userName,
                                    userEmail: editing.userEmail,
                                  },
                                },
                                {
                                  onSuccess: () => {
                                    toast.success("수정되었습니다.");
                                    cancelEdit();
                                  },
                                  onError: (err) => toast.error(err.message),
                                },
                              );
                            }}
                          >
                            저장
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={cancelEdit}
                          >
                            취소
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => startEdit(u)}
                          >
                            수정
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            className="text-red-600 border-red-200"
                            variant="outline"
                            disabled={deleteUser.isPending}
                            onClick={() => {
                              if (
                                !window.confirm(
                                  `id ${u.id} 사용자를 삭제할까요?`,
                                )
                              ) {
                                return;
                              }
                              deleteUser.mutate(u.id, {
                                onSuccess: () => toast.success("삭제되었습니다."),
                                onError: (err) => toast.error(err.message),
                              });
                            }}
                          >
                            삭제
                          </Button>
                        </>
                      )}
                    </div>
                  </TCell>
                </TRow>
              ))}
            </TBody>
          </Table>
        )}
      </div>

      {data && data.totalElements > 0 && (
        <Pagination
          totalCount={Number(data.totalElements)}
          currentPage={data.page}
          pageSize={data.size}
          onPageChange={setPage}
        />
      )}
    </Card>
  );
}
