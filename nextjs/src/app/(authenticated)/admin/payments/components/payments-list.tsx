"use client";

import { useState } from "react";
import { useGetPayments } from "@/hooks/react-query/payment/use-get-all";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export function PaymentsList() {
  const { data: payments, isLoading, error } = useGetPayments();

  if (isLoading) {
    return <div>Loading payments...</div>;
  }

  if (error) {
    return <div>Error loading payments: {error.message}</div>;
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "APPROVED":
        return <Badge variant="default" className="bg-green-500 text-white">APPROVED</Badge>;
      case "PENDING":
        return <Badge variant="default" className="bg-orange-500 text-white">{status}</Badge>;
      case "REJECTED":
        return <Badge variant="destructive" className="bg-red-500 text-white">REJECTED</Badge>;
      default:
        return <Badge variant={"secondary"}>{status}</Badge>;
    }
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments?.map((payment) => (
            <TableRow key={payment.id}>
              <TableCell>{payment.userId}</TableCell>
              <TableCell>R${payment.amount.toFixed(2)}</TableCell>
              <TableCell>
                {getStatusBadge(payment.status)}
              </TableCell>
              <TableCell>
                {new Date(payment.createdAt).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody >
      </Table >
    </>
  );
}
