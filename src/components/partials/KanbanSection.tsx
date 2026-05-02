import { Badge, Button, Card } from "flowbite-react";
import { AiOutlinePlus } from "react-icons/ai";
// import { CgOptions } from "react-icons/cg";
import { GiFlyingFlag } from "react-icons/gi";
// import { IoArchive } from "react-icons/io5";
import { LuTimer } from "react-icons/lu";
import { SectionType, TaskType } from "./Types";
import { useDraggable, useDroppable } from "@dnd-kit/core";

type KanbanSectionProps = {
    section: SectionType;
    tasks: TaskType[];
}

type TaskCardProps = {
    task: TaskType;
}

interface Flag {
    color: string,
    title: string
}

export default function KanbanSection({ section, tasks }: KanbanSectionProps) {

    const { setNodeRef } = useDroppable({
        id: section.status,
    });

    return (
        <div className="flex flex-col text-slate-700">
            <div className="row m-2 flex flex-row items-center justify-between">
                <div className="col flex items-center justify-start gap-x-2">
                    <span className="text-2xl font-semibold border-none bg-transparent">{section.title}</span>
                    <Badge
                        color="gray"
                        size="xs"
                        className="flex justify-center rounded-full hover:bg-white"
                    >
                        {tasks.length}
                    </Badge>
                </div>
            </div>
            <div className="row m-2">
                <Button className="flex w-full border-0 bg-slate-600 p-0 text-slate-200 *:flex-row *:items-center *:justify-center *:gap-x-1 hover:*:text-white dark:bg-slate-400 dark:text-slate-600">
                    <AiOutlinePlus />
                    <span className="text-lg font-bold">Add Task</span>
                </Button>
            </div>
            <div className="row p-2 flex-1">
                <div ref={setNodeRef} className="min-h-full flex flex-col gap-y-2">
                    {tasks.map((taskItem) => (
                        <TaskCard key={taskItem._id} task={taskItem} />
                    ))}
                </div>
            </div>
        </div>
    );
}

function TaskCard({ task }: TaskCardProps) {

    const flag: {[key: number]: Flag} = {
        1: {color: "text-red-600", title: "High"},
        2: {color: "text-amber-500", title: "Med"},
        3: {color: "text-sky-600", title: "Low"}
    }

    const { attributes, listeners, transform, setNodeRef } = useDraggable({
        id: task._id
    })

    const style = transform ? { transform: `translate(${transform.x}px, ${transform.y}px)` } : undefined;

    return (
        <div ref={setNodeRef}
            {...listeners}
            {...attributes}
            style={style}
        >
            <Card
                className="max-w-sm cursor-pointer overflow-hidden border-0 shadow-sm shadow-slate-400 ring-sky-700 ring-offset-2 *:p-2 hover:ring-2"
            >
                <div className="flex flex-col justify-between">
                    <div className="flex flex-row items-center justify-between gap-x-2">
                        <div className="flex flex-row items-center gap-x-2">
                            <div className="priorityTag flex flex-row items-center gap-x-1 rounded-full bg-slate-200 px-2 py-1 shadow-sm shadow-slate-300">
                                <GiFlyingFlag className={flag[task.priority].color} />
                                <span className="text-xs font-semibold">{flag[task.priority].title}</span>
                            </div>
                            <div className="priorityTag flex flex-row items-center gap-x-1 rounded-full bg-slate-200 px-2 py-1 shadow-sm shadow-slate-300">
                                <LuTimer className="text-sky-500" />
                                <span className="text-xs font-semibold">12h</span>
                            </div>
                        </div>
                        {/* <div className="flex flex-row shadow-sm shadow-slate-300 items-center gap-x-1 text-xs rounded-full bg-slate-200 px-2 py-1">
                        <IoArchive className="text-amber-500" />
                        <span>Arch.</span>
                    </div> */}
                    </div>
                    <span className="text-lg font-bold tracking-tight text-gray-900">
                        {task.title}
                    </span>
                </div>
                <p className="text-sm font-normal text-gray-700 dark:text-white">
                    {task.desc}
                </p>
                <div className="flex flex-row justify-between border-t border-gray-300 pt-2 *:font-normal">
                    <p className="text-xs font-light text-amber-950 dark:text-amber-400">
                        Created on: {task.createdOn}
                    </p>
                    {/* <Avatar.Group className="-space-x-3">
                        {task.users?.map((user) => (
                            <Avatar
                                key={user}
                                img={`https://randomuser.me/api/portraits/men/${user}.jpg`}
                                size="xs"
                                stacked
                                rounded
                            />
                        ))}
                    </Avatar.Group> */}
                </div>
            </Card>
        </div>
    );
}
