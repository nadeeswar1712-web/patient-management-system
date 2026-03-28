import React, {
  useEffect, useState, useMemo, useCallback, memo,
} from "react";
import { useDispatch, useSelector }  from "react-redux";
import {
  fetchPatients, setSelectedUser,
} from "../features/usersSlice";
import { Pagination, Input, Tag, Badge, Tooltip, Spin, Alert } from "antd";
import {
  SearchOutlined, UserAddOutlined, ManOutlined, WomanOutlined,
  ReloadOutlined, MailOutlined, PhoneOutlined, BankOutlined,
  HeartOutlined, CalendarOutlined, UserOutlined, TeamOutlined,
} from "@ant-design/icons";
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

// ── Memoized UserCard ────────────────────────────────────────────────────────
const UserCardItem = memo(({ user, onSelect }) => (
  <UserCard $gender={user.gender}>
    <UserTop>
      <Avatar
        src={user.image}
        alt={user.user?.first_name}
        $gender={user.gender}
        loading="lazy"
        width={48}
        height={48}
        onError={(e) => {
          e.target.src = `https://ui-avatars.com/api/?name=${user.user?.first_name}+${user.user?.last_name}&background=0a2e52&color=fff`;
        }}
      />
      <UserMeta>
        <UserName>
          {user.gender === "male"
            ? <ManOutlined style={{ color: "#1565c0", marginRight: 4 }} />
            : <WomanOutlined style={{ color: "#c2185b", marginRight: 4 }} />
          }
          {user.user?.first_name} {user.user?.last_name}
        </UserName>
        <Tag color={ROLE_COLOR[user.user?.role]?.color || "default"}>
          <UserOutlined style={{ marginRight: 4 }} />
          {ROLE_COLOR[user.user?.role]?.label || user.user?.role}
        </Tag>
      </UserMeta>
    </UserTop>

    <Divider />

    <InfoRow>
      <MailOutlined style={{ color: "#1565c0", flexShrink: 0 }} />
      <span>{user.user?.email}</span>
    </InfoRow>
    <InfoRow>
      <PhoneOutlined style={{ color: "#1565c0", flexShrink: 0 }} />
      <span>{user.user?.phone || "N/A"}</span>
    </InfoRow>
    <InfoRow>
      <BankOutlined style={{ color: "#1565c0", flexShrink: 0 }} />
      <span>{user.address}</span>
    </InfoRow>
    <InfoRow>
      <HeartOutlined style={{ color: "#c0392b", flexShrink: 0 }} />
      <span>{user.blood_group || "Unknown"}</span>
      &nbsp;|&nbsp;
      <CalendarOutlined style={{ color: "#1565c0", flexShrink: 0 }} />
      <span>DOB {user.date_of_birth}</span>
    </InfoRow>

    <Tooltip title="Pre-fill appointment form with this patient">
      <UseAsPatientBtn onClick={() => onSelect(user)}>
        <UserAddOutlined style={{ marginRight: 6 }} />
        Use as Patient
      </UseAsPatientBtn>
    </Tooltip>
  </UserCard>
));
// ────────────────────────────────────────────────────────────────────────────

const UserList = () => {
  const dispatch                = useDispatch();
  const { list, status, error } = useSelector((s) => s.users);
  const [search,      setSearch]      = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch on mount
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchPatients());
    }
  }, [dispatch, status]);

  // Retry
  const handleRetry = useCallback(() => {
    dispatch(fetchPatients());
  }, [dispatch]);

  // Memoized filter
  const filtered = useMemo(
    () =>
      (list || []).filter(
        (u) =>
          `${u.user?.first_name} ${u.user?.last_name}`
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          (u.user?.email || "").toLowerCase().includes(search.toLowerCase())
      ),
    [list, search]
  );

  // Reset page on search
  useEffect(() => { setCurrentPage(1); }, [search]);

  // Memoized paginate
  const paginated = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

  // Memoized select handler
  const handleSelectUser = useCallback(
    (user) => {
      dispatch(setSelectedUser(user));
      const el = document.getElementById("appointment-form");
      if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    },
    [dispatch]
  );

  // Error state
  if (status === "failed") {
    return (
      <Section>
        <Alert
          message="Failed to Load Users"
          description={error}
          type="error"
          showIcon
          action={
            <button
              onClick={handleRetry}
              style={{
                background: "#c0392b", color: "#fff",
                border: "none", borderRadius: 8,
                padding: "6px 14px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 6,
              }}
            >
              <ReloadOutlined /> Retry
            </button>
          }
        />
      </Section>
    );
  }

  return (
    <Section>

      {/* Header */}
      <SectionHeader>
        <SectionTitle>
          <TeamOutlined style={{ color: "#1565c0", marginRight: 8 }} />
          Patient Directory&nbsp;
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
          style={{ width: 280, borderRadius: 30, borderColor: "#dce8f5" }}
        />
      </SectionHeader>

      {/* ── Fix: Spin tip → description ─────────────────────────────────── */}
      <Spin
        spinning={status === "loading"}
        indicator={null}
        description="Loading patients..."
      >
      {/* ─────────────────────────────────────────────────────────────────── */}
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
                  <SearchOutlined style={{ fontSize: 40, color: "#b0bec5" }} />
                  <p className="mt-2">No users match your search.</p>
                </div>
              )
            : paginated.map((user) => (
                <div
                  className="col-12 col-sm-6 col-md-4 col-lg-3"
                  key={user.id}
                >
                  <UserCardItem
                    user={user}
                    onSelect={handleSelectUser}
                  />
                </div>
              ))
          }
        </div>
      </Spin>

      {/* Pagination */}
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