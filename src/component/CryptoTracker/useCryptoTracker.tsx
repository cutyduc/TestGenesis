"use client";

import { useQueryGetCoins } from "@/src/services/coin.service";
import { Alert } from "@mui/material";
import { useState } from "react";

export const useCryptoTracker = () => {
  const { data, isLoading, refetch } = useQueryGetCoins();
  const [search, setSeacrh] = useState("");

  const keyword = search.toLowerCase();
  const dataNew = data?.filter(
    (coin) =>
      coin.name.toLowerCase().includes(keyword) ||
      coin.symbol.toLowerCase().includes(keyword)
  );
  const handleRefecth = () => {
    setSeacrh("");
    refetch();
  };

  return [
    { data: data || [], isLoading, search, dataNew },
    { handleRefecth, setSeacrh },
  ];
};
