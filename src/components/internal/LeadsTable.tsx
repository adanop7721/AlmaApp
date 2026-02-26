"use client";

import { useState } from "react";
import styled from "styled-components";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setReachedOut, LeadStatus } from "@/store/leadsSlice";
import type { Lead } from "@/store/leadsSlice";
import { markReachedOut } from "@/lib/api";
import { Search, ChevronDown } from "lucide-react";

const Toolbar = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
`;

const SearchWrap = styled.div`
  position: relative;
  width: 260px;
`;

const SearchIcon = styled(Search)`
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--alma-text-icon);
  pointer-events: none;
`;

const SearchInput = styled.input`
  width: 100%;
  border: 1px solid var(--alma-border);
  border-radius: 6px;
  padding: 9px 12px 9px 34px;
  font-size: 14px;
  outline: none;
  background: var(--alma-white);

  &:focus {
    border-color: var(--alma-text-icon);
  }

  &::placeholder {
    color: var(--alma-text-placeholder);
  }
`;

const FilterWrap = styled.div`
  position: relative;
`;

const FilterBtn = styled.select`
  border: 1px solid var(--alma-border);
  border-radius: 6px;
  padding: 9px 32px 9px 12px;
  font-size: 14px;
  outline: none;
  background: var(--alma-white);
  cursor: pointer;
  appearance: none;
  color: var(--alma-text-mid);

  &:focus {
    border-color: var(--alma-text-icon);
  }
`;

const FilterChevron = styled(ChevronDown)`
  position: absolute;
  right: 9px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--alma-text-icon);
  pointer-events: none;
`;

const TableWrap = styled.div`
  background: var(--alma-white);
  border: 1px solid var(--alma-border);
  border-radius: 10px;
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;

const Thead = styled.thead``;

const Th = styled.th`
  padding: 13px 16px;
  text-align: left;
  font-weight: 500;
  font-size: 13px;
  color: var(--alma-text-dim);
  border-bottom: 1px solid var(--alma-border);
  white-space: nowrap;
  user-select: none;
`;

const Tr = styled.tr<{ $hoverable?: boolean }>`
  &:not(:last-child) td {
    border-bottom: 1px solid var(--alma-row-divider);
  }

  ${(p) =>
    p.$hoverable &&
    `
    &:hover td { background: var(--alma-bg-hover); }
    &:hover .row-action { opacity: 1; }
  `}
`;

const Td = styled.td`
  padding: 14px 16px;
  color: var(--alma-black);
  vertical-align: middle;
`;

const TdRight = styled(Td)`
  text-align: right;
`;

const LeadName = styled.div`
  font-weight: 500;
  font-size: 14px;
  color: var(--alma-black);
`;

const StatusText = styled.span`
  font-size: 13px;
  font-weight: 400;
  color: var(--alma-black);
`;

const RowAction = styled.button`
  opacity: 0;
  padding: 5px 12px;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid var(--alma-border);
  border-radius: 5px;
  background: var(--alma-white);
  cursor: pointer;
  color: var(--alma-black);
  white-space: nowrap;
  transition: opacity 0.15s, background 0.15s;

  &:hover {
    background: var(--alma-black);
    color: var(--alma-white);
    border-color: var(--alma-black);
  }

  &:disabled {
    cursor: default;
    color: var(--alma-text-icon);
    border-color: var(--alma-border-faint);
    background: var(--alma-white);
  }
`;

const PaginationRow = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
  padding: 12px 16px;
  border-top: 1px solid var(--alma-row-divider);
`;

const PageBtn = styled.button<{ $active?: boolean }>`
  width: 30px;
  height: 30px;
  border-radius: 5px;
  border: 1px solid
    ${(p) => (p.$active ? "var(--alma-black)" : "var(--alma-border)")};
  background: ${(p) => (p.$active ? "var(--alma-black)" : "var(--alma-white)")};
  color: ${(p) => (p.$active ? "var(--alma-white)" : "var(--alma-text-muted)")};
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover:not(:disabled) {
    border-color: var(--alma-black);
  }

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: var(--alma-text-icon);
  font-size: 14px;
`;

const ITEMS_PER_PAGE = 8;

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function LeadsTable() {
  const dispatch = useAppDispatch();
  const leads = useAppSelector((s) => s.leads.items);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"ALL" | LeadStatus>("ALL");
  const [page, setPage] = useState(1);

  const handleReachedOut = async (lead: Lead) => {
    try {
      await markReachedOut(lead.id);
      dispatch(setReachedOut(lead.id));
    } catch (err) {
      console.error("Failed to update lead status:", err);
    }
  };

  const filtered = leads.filter((l) => {
    const q = search.toLowerCase();
    const matchSearch =
      l.name.toLowerCase().includes(q) || l.email.toLowerCase().includes(q);
    const matchFilter = filter === "ALL" || l.status === filter;
    return matchSearch && matchFilter;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div>
      <Toolbar>
        <SearchWrap>
          <SearchIcon size={14} />
          <SearchInput
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </SearchWrap>
        <FilterWrap>
          <FilterBtn
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value as "ALL" | LeadStatus);
              setPage(1);
            }}
          >
            <option value="ALL">Status</option>
            <option value={LeadStatus.PENDING}>Pending</option>
            <option value={LeadStatus.REACHED_OUT}>Reached Out</option>
          </FilterBtn>
          <FilterChevron size={14} />
        </FilterWrap>
      </Toolbar>

      <TableWrap>
        <Table>
          <Thead>
            <Tr>
              <Th>Name ↓</Th>
              <Th>Submitted ↓</Th>
              <Th>Status ↓</Th>
              <Th>Country ↓</Th>
              <Th></Th>
            </Tr>
          </Thead>
          <tbody>
            {paginated.length === 0 ? (
              <Tr>
                <Td colSpan={5}>
                  <EmptyState>
                    {leads.length === 0
                      ? "No leads yet. Submit the public form to see them here."
                      : "No leads match your search."}
                  </EmptyState>
                </Td>
              </Tr>
            ) : (
              paginated.map((lead) => (
                <Tr key={lead.id} $hoverable>
                  <Td>
                    <LeadName>{lead.name}</LeadName>
                  </Td>
                  <Td>{formatDate(lead.createdAt)}</Td>
                  <Td>
                    <StatusText>
                      {lead.status === LeadStatus.PENDING
                        ? "Pending"
                        : "Reached Out"}
                    </StatusText>
                  </Td>
                  <Td>{lead.country}</Td>
                  <TdRight>
                    <RowAction
                      className="row-action"
                      onClick={() => handleReachedOut(lead)}
                      disabled={lead.status === LeadStatus.REACHED_OUT}
                    >
                      {lead.status === LeadStatus.REACHED_OUT
                        ? "Done"
                        : "Mark Reached Out"}
                    </RowAction>
                  </TdRight>
                </Tr>
              ))
            )}
          </tbody>
        </Table>

        {totalPages > 1 && (
          <PaginationRow>
            <PageBtn
              onClick={() => setPage((p) => p - 1)}
              disabled={currentPage === 1}
            >
              ‹
            </PageBtn>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <PageBtn
                key={n}
                $active={n === currentPage}
                onClick={() => setPage(n)}
              >
                {n}
              </PageBtn>
            ))}
            <PageBtn
              onClick={() => setPage((p) => p + 1)}
              disabled={currentPage === totalPages}
            >
              ›
            </PageBtn>
          </PaginationRow>
        )}
      </TableWrap>
    </div>
  );
}
