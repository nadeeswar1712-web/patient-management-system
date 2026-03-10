import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, setSelectedUser } from "../features/usersSlice";
import { Pagination, Input, Tag, Badge, Tooltip } from "antd";
import { SearchOutlined, UserOutlined, ManOutlined, WomanOutlined } from "@ant-design/icons";
import {
  Section, SectionHeader, SectionTitle,
  UserCard, UserTop, Avatar, UserMeta, UserName,
  Divider, InfoRow, UseAsPatientBtn,
  SkeletonCard, PaginationWrapper,
} from "./UserList.styles";

const PAGE_SIZE = 8;

const ROLE_COLOR = {
  admin:     { color: "green",  label: "Admin"     },
  moderator: { color: "orange", label: "Moderator" },
  user:      { color: "blue",   label: "User"      },
};

const UserList = () => {
  const dispatch  = useDispatch();
  const { list, status, error } = useSelector((s) => s.users);

  const [search,      setSearch]      = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (status === "idle") dispatch(fetchUsers());
  }, [dispatch, status]);

  // Filter
  const filtered = list.filter((u) =>
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    (u.company?.department || "").toLowerCase().includes(search.toLowerCase())
  );

  // Reset to page 1 when search changes
  useEffect(() => { setCurrentPage(1); }, [search]);

  // Paginate
  const startIndex  = (currentPage - 1) * PAGE_SIZE;
  const paginated   = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  if (status === "failed") {
    return (
      <div className="alert alert-danger mx-4 mt-4" role="alert">
        ❌ Failed to load users: {error}
      </div>
    );
  }

  return (
    <Section>
      {/* ── Header ── */}
      <SectionHeader>
        <SectionTitle>
          👥 Patient Directory&nbsp;
          <Badge
            count={filtered.length}
            style={{ backgroundColor: "#1565c0" }}
            overflowCount={999}
          />
        </SectionTitle>

        <Input
          prefix={<SearchOutlined style={{ color: "#b0bec5" }} />}
          placeholder="Search name, email, department…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          allowClear
          style={{
            width: 280,
            borderRadius: 30,
            borderColor: "#dce8f5",
          }}
        />
      </SectionHeader>

      {/* ── Grid ── */}
      <div className="row g-3">
        {status === "loading"
          ? Array.from({ length: PAGE_SIZE }).map((_, i) => (
              <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={i}>
                <SkeletonCard />
              </div>
            ))
          : paginated.length === 0
          ? (
            <div className="col-12 text-center py-5 text-muted">
              <div style={{ fontSize: 40 }}>🔍</div>
              <p className="mt-2">No users match your search.</p>
            </div>
          )
          : paginated.map((user) => (
              <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={user.id}>
                <UserCard $gender={user.gender}>
                  <UserTop>
                    <Avatar
                      src={user.image}
                      alt={user.firstName}
                      $gender={user.gender}
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=0a2e52&color=fff`;
                      }}
                    />
                    <UserMeta>
                      <UserName>
                        {user.gender === "male"
                          ? <ManOutlined style={{ color: "#1565c0", marginRight: 4 }} />
                          : <WomanOutlined style={{ color: "#c2185b", marginRight: 4 }} />
                        }
                        {user.firstName} {user.lastName}
                      </UserName>
                      <Tag color={ROLE_COLOR[user.role]?.color || "default"}>
                        {ROLE_COLOR[user.role]?.label || user.role}
                      </Tag>
                    </UserMeta>
                  </UserTop>

                  <Divider />

                  <InfoRow>📧 <span>{user.email}</span></InfoRow>
                  <InfoRow>📱 <span>{user.phone}</span></InfoRow>
                  <InfoRow>
                    🏢 <span>{user.company?.department} · {user.company?.title}</span>
                  </InfoRow>
                  <InfoRow>
                    🩸 <span>{user.bloodGroup}</span>
                    &nbsp;|&nbsp;
                    🎂 <span>Age {user.age}</span>
                  </InfoRow>

                  <Tooltip title="Pre-fill appointment form with this patient">
                    <UseAsPatientBtn
                      onClick={() => {
                        dispatch(setSelectedUser(user));
                        window.scrollTo({ top: document.getElementById("appointment-form")?.offsetTop - 80, behavior: "smooth" });
                      }}
                    >
                      <UserOutlined /> + Use as Patient
                    </UseAsPatientBtn>
                  </Tooltip>
                </UserCard>
              </div>
            ))}
      </div>

      {/* ── Pagination ── */}
      {filtered.length > PAGE_SIZE && (
        <PaginationWrapper>
          <Pagination
            current={currentPage}
            pageSize={PAGE_SIZE}
            total={filtered.length}
            onChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            showSizeChanger={false}
            showTotal={(total, range) =>
              `${range[0]}–${range[1]} of ${total} users`
            }
          />
        </PaginationWrapper>
      )}
    </Section>
  );
};

export default UserList;