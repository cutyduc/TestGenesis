"use client";

import { useQueryGetCoins } from "@/src/services/coin.service";
import { Alert } from "@mui/material";
import { useState } from "react";

export const useCryptoTracker = () => {
  const { data, isLoading, refetch } = useQueryGetCoins();
  const [text, setText] = useState("");

  const keyword = text.toLowerCase();
  const dataNew = data?.filter(
    (coin) =>
      coin.name.toLowerCase().includes(keyword) ||
      coin.symbol.toLowerCase().includes(keyword)
  );

  const handleRefecth = () => {
    setText("");
    refetch();
  };

  return [
    { data: data || [], isLoading, text, dataNew },
    { handleRefecth, setText },
  ] as const;
};
