export default {
  async beforeCreate(event: any) {
    const user = event?.state?.user;

    event.params.data.createdByName = user
      ? `${user.firstname ?? ""} ${user.lastname ?? ""}`.trim() || user.email
      : "system";
  },

  async beforeUpdate(event: any) {
    const user = event?.state?.user;

    if (!event.params.data.createdByName) {
      event.params.data.createdByName = user
        ? `${user.firstname ?? ""} ${user.lastname ?? ""}`.trim() || user.email
        : "system";
    }
  },
};
