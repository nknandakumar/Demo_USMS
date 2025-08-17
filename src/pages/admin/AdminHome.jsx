import React from "react";
import { Layers, Users, User } from "lucide-react";

export default function AdminHome() {
	const stats = [
		{
			label: "Total Classes",
			value: 18,
			icon: Layers,
			color: "bg-blue-100",
			iconColor: "text-blue-600",
		},
		{
			label: "Teachers",
			value: 12,
			icon: Users,
			color: "bg-green-100",
			iconColor: "text-green-600",
		},
		{
			label: "Students",
			value: 920,
			icon: User,
			color: "bg-purple-100",
			iconColor: "text-purple-600",
		},
		{
			label: "Sections",
			value: 2,
			icon: Layers,
			color: "bg-orange-100",
			iconColor: "text-orange-600",
		},
	];

	const recentActivities = [
		{
			id: 1,
			activity: "New class '9-B' created",
			time: "2 hours ago",
			type: "class",
		},
		{
			id: 2,
			activity: "Teacher 'Anita Sharma' added to Mathematics department",
			time: "4 hours ago",
			type: "teacher",
		},
		{
			id: 3,
			activity: "35 students enrolled in 'Science Fair' event",
			time: "1 day ago",
			type: "event",
		},
		{
			id: 4,
			activity: "Class 10-A attendance updated",
			time: "1 day ago",
			type: "attendance",
		},
		{
			id: 5,
			activity: "New student 'Rahul Kumar' admitted to Class 6",
			time: "2 days ago",
			type: "student",
		},
		{
			id: 6,
			activity: "Teacher 'Rajesh Kumar' assigned to Class 7-B",
			time: "3 days ago",
			type: "assignment",
		},
		{
			id: 7,
			activity: "Annual sports meet scheduled for next month",
			time: "4 days ago",
			type: "event",
		},
		{
			id: 8,
			activity: "Parent-teacher meeting for Class 9 scheduled",
			time: "5 days ago",
			type: "meeting",
		},
	];

	const upcomingEvents = [
		{ id: 1, event: "Annual Sports Day", date: "2024-03-15", type: "sports" },
		{
			id: 2,
			event: "Science Exhibition",
			date: "2024-03-20",
			type: "academic",
		},
		{
			id: 3,
			event: "Parent-Teacher Meeting",
			date: "2024-03-25",
			type: "meeting",
		},
		{ id: 4, event: "Cultural Festival", date: "2024-04-01", type: "cultural" },
	];

	const quickStats = [
		{
			label: "Average Attendance",
			value: "94.2%",
			change: "+2.1%",
			trend: "up",
		},
		{
			label: "Top Performing Class",
			value: "Class 10-A",
			change: "96.8%",
			trend: "up",
		},
		{
			label: "New Admissions",
			value: "45",
			change: "This Month",
			trend: "neutral",
		},
		{
			label: "Teacher Retention",
			value: "98.5%",
			change: "+1.2%",
			trend: "up",
		},
	];

	return (
		<div className="space-y-6">
			{/* Main Stats */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{stats.map((s) => (
					<div
						key={s.label}
						className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between"
					>
						<div>
							<p className="text-gray-500 text-sm">{s.label}</p>
							<p className="text-3xl font-bold text-gray-900">{s.value}</p>
						</div>
						<div
							className={`w-12 h-12 ${s.color} rounded-lg flex items-center justify-center`}
						>
							<s.icon className={`${s.iconColor}`} />
						</div>
					</div>
				))}
			</div>

			{/* Quick Stats */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
				{quickStats.map((stat) => (
					<div
						key={stat.label}
						className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
					>
						<p className="text-gray-500 text-xs font-medium">{stat.label}</p>
						<p className="text-2xl font-bold text-gray-900 mt-1">
							{stat.value}
						</p>
						<div className="flex items-center mt-2">
							<span
								className={`text-xs font-medium ${
									stat.trend === "up"
										? "text-green-600"
										: stat.trend === "down"
										? "text-red-600"
										: "text-gray-600"
								}`}
							>
								{stat.change}
							</span>
							{stat.trend === "up" && (
								<span className="text-green-600 ml-1">↑</span>
							)}
							{stat.trend === "down" && (
								<span className="text-red-600 ml-1">↓</span>
							)}
						</div>
					</div>
				))}
			</div>

			{/* Content Grid */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Recent Activity */}
				<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
					<h2 className="text-lg font-semibold text-gray-900 mb-4">
						Recent Activity
					</h2>
					<div className="space-y-3">
						{recentActivities.slice(0, 6).map((activity) => (
							<div
								key={activity.id}
								className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
							>
								<div
									className={`w-2 h-2 rounded-full mt-2 ${
										activity.type === "class"
											? "bg-blue-500"
											: activity.type === "teacher"
											? "bg-green-500"
											: activity.type === "event"
											? "bg-purple-500"
											: activity.type === "attendance"
											? "bg-orange-500"
											: activity.type === "student"
											? "bg-indigo-500"
											: activity.type === "assignment"
											? "bg-teal-500"
											: activity.type === "meeting"
											? "bg-pink-500"
											: "bg-gray-500"
									}`}
								></div>
								<div className="flex-1">
									<p className="text-sm text-gray-700">{activity.activity}</p>
									<p className="text-xs text-gray-500 mt-1">{activity.time}</p>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Upcoming Events */}
				<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
					<h2 className="text-lg font-semibold text-gray-900 mb-4">
						Upcoming Events
					</h2>
					<div className="space-y-3">
						{upcomingEvents.map((event) => (
							<div
								key={event.id}
								className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
							>
								<div className="flex items-center gap-3">
									<div
										className={`w-3 h-3 rounded-full ${
											event.type === "sports"
												? "bg-green-500"
												: event.type === "academic"
												? "bg-blue-500"
												: event.type === "meeting"
												? "bg-orange-500"
												: event.type === "cultural"
												? "bg-purple-500"
												: "bg-gray-500"
										}`}
									></div>
									<div>
										<p className="text-sm font-medium text-gray-700">
											{event.event}
										</p>
										<p className="text-xs text-gray-500">{event.date}</p>
									</div>
								</div>
								<span
									className={`text-xs px-2 py-1 rounded-full ${
										event.type === "sports"
											? "bg-green-100 text-green-700"
											: event.type === "academic"
											? "bg-blue-100 text-blue-700"
											: event.type === "meeting"
											? "bg-orange-100 text-orange-700"
											: event.type === "cultural"
											? "bg-purple-100 text-purple-700"
											: "bg-gray-100 text-gray-700"
									}`}
								>
									{event.type}
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
