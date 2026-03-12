import { useContext, useState } from "react";
import Calendar from "react-calendar";
import { AppContext } from "../context/AppContext";
import "react-calendar/dist/Calendar.css";

const CalendarPage = () => {
  const { tasks, projects } = useContext(AppContext);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const tasksDueOnSelected = tasks.filter(
    (task) => task.dueDate === formatDate(selectedDate),
  );

  const getProjectName = (projectId) => {
    const project = projects.find((p) => p.id === projectId);
    return project ? project.name : "Unknown";
  };

  const priorityColors = {
    High: "bg-red-100 text-red-800",
    Medium: "bg-yellow-100 text-yellow-800",
    Low: "bg-green-100 text-green-800",
  };

  const statusColors = {
    Pending: "bg-gray-100 text-gray-800",
    "In Progress": "bg-blue-100 text-blue-800",
    Completed: "bg-green-100 text-green-800",
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-stone-800">Calendar</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2 bg-white p-4 rounded-lg shadow-sm border border-stone-200">
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            className="w-full border-0"
          />
        </div>

        <div className="lg:w-1/2">
          <h2 className="text-xl font-semibold mb-4 text-stone-700">
            Tasks due on {selectedDate.toDateString()}
          </h2>

          {tasksDueOnSelected.length === 0 ? (
            <p className="text-stone-500 bg-white p-6 rounded-lg border border-stone-200 text-center">
              No tasks due on this date.
            </p>
          ) : (
            <ul className="bg-white rounded-lg shadow-sm border border-stone-200 divide-y divide-stone-200">
              {tasksDueOnSelected.map((task) => (
                <li key={task.id} className="p-4">
                  <div>
                    <h3 className="font-medium text-stone-800">{task.title}</h3>
                    <p className="text-sm text-stone-600">
                      Project: {getProjectName(task.projectId)} | Assignee:{" "}
                      {task.assignee}
                    </p>
                    <div className="flex gap-2 mt-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          priorityColors[task.priority]
                        }`}
                      >
                        {task.priority}
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          statusColors[task.status]
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
