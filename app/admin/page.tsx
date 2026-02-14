"use client";
import AdminSidebar from "@/components/ui/AdminSidebar";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboard() {
  const [students, setStudents] = useState<any[]>([]);
  const [todayCount, setTodayCount] = useState(0);

  useEffect(() => {
    fetchStudents();
    fetchTodayAttendance();
  }, []);

  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/admin/students");
    const data = await res.json();
    setStudents(data);
  };

  const fetchTodayAttendance = async () => {
    const res = await fetch("http://localhost:5000/admin/attendance/today");
    const data = await res.json();
    setTodayCount(data.count);
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <Badge variant="outline">Live</Badge>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Students</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">
            {students.length}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Today’s Attendance</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold text-green-600">
            {todayCount}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="bg-green-100 text-green-700">Active</Badge>
          </CardContent>
        </Card>
      </div>

      {/* STUDENT TABLE */}
      <Card>
        <CardHeader>
          <CardTitle>Registered Students</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Roll No</TableHead>
                <TableHead>Registered On</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((s) => (
                <TableRow key={s._id}>
                  <TableCell>{s.name}</TableCell>
                  <TableCell>{s.rollNo}</TableCell>
                  <TableCell>
                    {new Date(s.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
