export const UserRolesEnum = {
  ADMIN: "admin",
  PROJECT_ADMIN: "project_admin",
  MEMBER: "member",
};

export const AvailableRoles = Object.values(UserRolesEnum);

// Input:
// UserRolesEnum = {
//   ADMIN: "admin",
//   PROJECT_ADMIN: "project_admin",
//   MEMBER: "member"
// }

// Output:
// Object.values(UserRolesEnum)
// // 👉 ["admin", "project_admin", "member"]

// So, AvailableRoles now contains:
// AvailableRoles = ["admin", "project_admin", "member"];

export const TaskStatusEnum = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  DONE: "done",
};

export const AvailableTaskStatuses = Object.values(TaskStatusEnum);
