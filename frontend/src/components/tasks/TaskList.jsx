import TaskCard from "./TaskCard";

function TaskList({ tasks, onDeleteTask, onEditTask, onUpdateStatus }) {
  const handleStatusChange = (id, newStatus) => {
    onUpdateStatus(id, newStatus);
  };

  return (
    <div
      className="
        grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
        gap-4
        p-4
      "
    >
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
          onStatusChange={handleStatusChange}
        />
      ))}
    </div>
  );
}

export default TaskList;
