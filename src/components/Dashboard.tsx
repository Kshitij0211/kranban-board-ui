import { Button } from "flowbite-react";
import { AiOutlinePlus } from "react-icons/ai";
import KanbanSection from "./partials/KanbanSection";
import { IoArchive } from "react-icons/io5";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { INITIAL_TASKS, SECTION } from "./partials/Data";
import { TaskType } from "./partials/Types";
import { useState } from "react";

export default function Dashboard() {

    const [tasks, setTasks] = useState<TaskType[]>(INITIAL_TASKS);

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;

        if (!over) return;

        const taskId = active.id as string;
        const newStatus = over.id as TaskType['status'];

        setTasks(() =>
            tasks.map((task) =>
                task._id === taskId ? { ...task, status: newStatus } : task
            )
        )
    }

    return (
        <div className="m-2 flex h-full flex-1 flex-col items-stretch justify-between">
            <div className="row m-2 flex flex-row justify-between">
                <span className="text-2xl font-semibold text-slate-950 dark:text-slate-50">
                    Task board
                </span>
                <div className="flex flex-row justify-end gap-x-3">
                    <Button color="warning">
                        <IoArchive className="mr-2 h-5 w-5" />
                        Archives
                    </Button>
                    <Button>
                        <AiOutlinePlus className="mr-2 h-5 w-5" />
                        Add Task
                    </Button>
                </div>
            </div>

            <div className="row grid flex-1 grid-cols-5 place-items-stretch justify-items-stretch gap-2 rounded-sm bg-slate-200 pt-2">
                <DndContext onDragEnd={handleDragEnd}>
                    {SECTION.map((section) => (
                        <KanbanSection key={section.status} section={section} tasks={tasks.filter((task) => task.status === section.status)} />
                    ))}
                </DndContext>

            </div>
        </div>
    );
}
