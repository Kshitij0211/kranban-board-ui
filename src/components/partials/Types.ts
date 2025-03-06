export type TaskStatus = "NOT_STARTED" | "IN_PROGRESS" | "ON_HOLD" | "UNDER_REVIEW" | "COMPLETED";

export type TaskType = {
    _id: string,
    title: string,
    desc: string,
    createdOn: string,
    target: string,
    status: TaskStatus,
    priority: number
    // users: number[]
}

export type SectionType = {
    status: TaskStatus,
    title: string,
    tasks: string[]
}