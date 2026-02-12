import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { motion } from "framer-motion";

const followerData = [
  { month: "Jan", followers: 1200 },
  { month: "Feb", followers: 1800 },
  { month: "Mar", followers: 2500 },
  { month: "Apr", followers: 3200 },
  { month: "May", followers: 4100 },
  { month: "Jun", followers: 5200 },
];

const engagementData = [
  { post: "Post 1", likes: 320, comments: 45 },
  { post: "Post 2", likes: 280, comments: 38 },
  { post: "Post 3", likes: 450, comments: 60 },
  { post: "Post 4", likes: 390, comments: 52 },
];

const platformData = [
  { name: "Instagram", value: 45 },
  { name: "Facebook", value: 25 },
  { name: "Twitter", value: 15 },
  { name: "YouTube", value: 15 },
];

const COLORS = ["#6366f1", "#22c55e", "#f97316", "#ef4444"];

export default function SocialMediaGrowthDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-gray-800">Social Media Growth Analysis</h1>
        <p className="text-gray-600">Track followers, engagement, and platform performance</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-sm text-gray-500">Total Followers</h2>
            <p className="text-2xl font-semibold">5,200+</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-sm text-gray-500">Monthly Growth</h2>
            <p className="text-2xl font-semibold">+22%</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-sm text-gray-500">Engagement Rate</h2>
            <p className="text-2xl font-semibold">7.8%</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-sm text-gray-500">Top Platform</h2>
            <p className="text-2xl font-semibold">Instagram</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Followers Growth */}
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">Followers Growth</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={followerData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="followers" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Engagement */}
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">Post Engagement</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={engagementData}>
                  <XAxis dataKey="post" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="likes" />
                  <Bar dataKey="comments" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform Distribution & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Pie Chart */}
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">Audience by Platform</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={platformData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  >
                    {platformData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Insights */}
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-3">Growth Insights</h2>
            <ul className="list-disc pl-5 text-gray-700 space-y-2">
              <li>Instagram contributes the highest audience share.</li>
              <li>Post 3 has the highest engagement.</li>
              <li>Consistent growth observed from March onwards.</li>
              <li>Video content performs better than images.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
