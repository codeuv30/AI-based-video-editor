import projectModel from "../schema/project.schema.js";

export async function fetchProjectById(userId, projectId) {
    try {
        const project = await projectModel.findOne({ userId, _id: projectId });
        return project;
    } catch (error) {
        throw error;
    }
}