import { ReactElement } from "react";

export interface UsersModel {
    id?: number;
    firstname?: string;
    lastname?: string;
    email?: string;
    isacitve?: boolean;
    departmentId?: number;
    bio?: string;
    avatar?: string;
    location?: string;
    phone?: string;
    joinDate?: string;
    website?: string;
    action?: ReactElement;
}

export interface GroupModel {
    id?: number;
    name?: string;
    description?: string;
    action?: ReactElement;
}

export interface PermissionModel {
    id?: number;
    name?: string;
    description?: string;
    action?: ReactElement;
}

export interface PermissionAssignmentModel {
    id: number;
    name: string;
    description: string;
    isAssigned: boolean;
}


export interface GroupAssignmentModel {
    id: number;
    name: string;
    description: string;
    isAssigned: boolean;
}

