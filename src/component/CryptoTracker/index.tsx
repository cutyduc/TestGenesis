"use client";
import {
  Box,
  Button,
  CardContent,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useCryptoTracker } from "./useCryptoTracker";
import Image from "next/image";

import ThemeToggle from "../ThemeToggle";
import FormatNumber from "@/src/utils/FormatNumber";

export default function CryptoTracker() {
  const [value, handle] = useCryptoTracker();
  const { data, isLoading, search, dataNew } = value;
  const { handleRefecth, setSeacrh } = handle;

  return (
    <CardContent>
      <Box>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography sx={{ paddingY: 2, fontSize: 24 }}>
            Crypto Tracker Dashboard
          </Typography>{" "}
          <ThemeToggle />
        </Box>

        <Box sx={{ display: "flex", paddingBottom: 2, gap: 2 }}>
          <TextField
            label="Tìm kiếm"
            value={search}
            onChange={(e) => setSeacrh(e.target.value)}
            fullWidth
          />
          <Button variant="contained" onClick={handleRefecth}>
            Refresh
          </Button>
        </Box>
      </Box>
      <Box
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        {isLoading ? (
          <CircularProgress />
        ) : (
          <TableContainer
            component={Paper}
            sx={{
              overflowX: "auto",
            }}
          >
            <Table
              sx={{ minWidth: 650, tableLayout: "fixed" }}
              aria-label="crypto table"
            >
              {/* ===== TABLE HEAD ===== */}
              <TableHead>
                <TableRow sx={{ backgroundColor: "#C0C0C0" }}>
                  <TableCell>Tên</TableCell>

                  <TableCell
                    sx={{
                      display: { xs: "none", sm: "table-cell" },
                    }}
                  >
                    Symbol
                  </TableCell>

                  <TableCell align="right">Giá (USD)</TableCell>

                  <TableCell align="right">% 24h</TableCell>
                </TableRow>
              </TableHead>

              {/* ===== TABLE BODY ===== */}
              <TableBody>
                {dataNew?.map((coin) => (
                  <TableRow
                    key={coin.name}
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                      "&:hover": {
                        backgroundColor: "grey.100",
                        cursor: "pointer",
                      },
                    }}
                  >
                    {/* ===== NAME + IMAGE ===== */}
                    <TableCell component="th" scope="row">
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                        }}
                      >
                        <Image
                          src={coin.image}
                          alt={coin.name}
                          width={28}
                          height={28}
                        />

                        <Box>
                          <Typography
                            fontWeight={500}
                            sx={{ fontSize: { xs: 13, sm: 14 } }}
                          >
                            {coin.name}
                          </Typography>

                          {/* Symbol hiển thị trên mobile */}
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: { xs: "block", sm: "none" } }}
                          >
                            {coin.symbol.toUpperCase()}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    {/* ===== SYMBOL (DESKTOP ONLY) ===== */}
                    <TableCell
                      sx={{
                        display: { xs: "none", sm: "table-cell" },
                      }}
                    >
                      <Typography>{coin.symbol.toUpperCase()}</Typography>
                    </TableCell>

                    {/* ===== PRICE ===== */}
                    <TableCell align="right">
                      <Typography sx={{ fontSize: { xs: 13, sm: 14 } }}>
                        <FormatNumber value={coin.current_price} />
                      </Typography>
                    </TableCell>

                    {/* ===== CHANGE % ===== */}
                    <TableCell align="right">
                      <Typography
                        sx={{
                          fontSize: { xs: 13, sm: 14 },
                          fontWeight: 500,
                          color:
                            coin.price_change_percentage_24h >= 0
                              ? "success.main"
                              : "error.main",
                        }}
                      >
                        <FormatNumber
                          value={coin.price_change_percentage_24h}
                        />
                        %
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </CardContent>
  );
}
