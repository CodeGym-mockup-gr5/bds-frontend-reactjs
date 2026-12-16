import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import useAuth from '../../../hooks/useAuth';
import { soSanhNamQuery } from './thongKeQueries';

function buildCompareYears(yearOptions) {
  const latest = yearOptions[0];
  return yearOptions.length > 1 ? yearOptions : [latest, latest - 1];
}

export default function useSoSanhNam(yearOptions) {
  const { user } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;
  const years = buildCompareYears(yearOptions);
  const [selected, setSelected] = useState({ namA: null, namB: null });
  const namA = selected.namA ?? years[0];
  const namB = selected.namB ?? years[1];

  const query = useQuery({
    ...soSanhNamQuery(userKey, namA, namB),
    enabled: Boolean(userKey) && namA !== namB,
    placeholderData: keepPreviousData,
  });

  return {
    years,
    namA,
    namB,
    data: query.data ?? null,
    isLoading: query.isPending,
    isFetching: query.isFetching,
    isError: query.isError && !query.data,
    refetch: query.refetch,
    changeNamA: (value) => setSelected((prev) => ({ ...prev, namA: Number(value) })),
    changeNamB: (value) => setSelected((prev) => ({ ...prev, namB: Number(value) })),
  };
}
