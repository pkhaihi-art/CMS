import { apiUrl, apiTenantUrl } from '.';

const baseHeader = {
    'Content-Type': 'application/json',
};

const multipartFormHeader = {
    'Content-Type': 'multipart/form-data',
};

const apiConfig = {
    // Account APIs
    account: {
        login: {
            baseURL: `${apiUrl}v1/account/login`,
            method: 'POST',
            headers: baseHeader,
        },
        loginBasic: {
            baseURL: `${apiUrl}api/token`,
            method: 'POST',
            headers: baseHeader,
        },
        loginSSO: {
            baseURL: `${apiUrl}v1/account/login-sso`,
            method: 'POST',
            headers: baseHeader,
        },
        getProfile: {
            baseURL: `${apiUrl}v1/account/profile`,
            method: 'GET',
            headers: baseHeader,
        },
        updateProfile: {
            baseURL: `${apiUrl}v1/account/update_profile_admin`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'ACC_U_PROFILE_AD',
        },
        getById: {
            baseURL: `${apiUrl}v1/account/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'ACC_V',
        },
        getList: {
            baseURL: `${apiUrl}v1/account/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'ACC_L',
        },
        createAdmin: {
            baseURL: `${apiUrl}v1/account/create_admin`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'ACC_C_AD',
        },
        updateAdmin: {
            baseURL: `${apiUrl}v1/account/update_admin`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'ACC_U_AD',
        },
        delete: {
            baseURL: `${apiUrl}v1/account/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'ACC_D',
        },
        refreshToken: {
            baseURL: `${apiUrl}v1/account/refresh_token`,
            method: 'POST',
            headers: baseHeader,
        },
        logout: {
            baseURL: `${apiUrl}v1/account/logout`,
            method: 'GET',
            headers: baseHeader,
        },
        changePassword: {
            baseURL: `${apiUrl}v1/account/change-password`,
            method: 'PUT',
            headers: baseHeader,
        },
    },

    // Student APIs
    student: {
        getList: {
            baseURL: `${apiUrl}v1/student/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'ST_L',
        },
        getById: {
            baseURL: `${apiUrl}v1/student/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'ST_V',
        },
        profile: {
            baseURL: `${apiUrl}v1/student/profile`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'ST_U_P',
        },
        update: {
            baseURL: `${apiUrl}v1/student/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'ST_U',
        },
        clientUpdate: {
            baseURL: `${apiUrl}v1/student/client_update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'ST_U_U',
        },
        delete: {
            baseURL: `${apiUrl}v1/student/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'ST_D',
        },
        register: {
            baseURL: `${apiUrl}v1/student/signup`,
            method: 'POST',
            headers: baseHeader,
        },
        otp: {
            baseURL: `${apiUrl}v1/student/verify`,
            method: 'POST',
            headers: baseHeader,
        },
    },

    // Educator APIs
    educator: {
        getList: {
            baseURL: `${apiUrl}v1/educator/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'ED_L',
        },
        getById: {
            baseURL: `${apiUrl}v1/educator/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'ED_V',
        },
        profile: {
            baseURL: `${apiUrl}v1/educator/profile`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'ED_U_P',
        },
        update: {
            baseURL: `${apiUrl}v1/educator/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'ED_U',
        },
        clientUpdate: {
            baseURL: `${apiUrl}v1/educator/client_update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'ED_U_U',
        },
        approve: {
            baseURL: `${apiUrl}v1/educator/approve`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'ED_AP',
        },
        reject: {
            baseURL: `${apiUrl}v1/educator/reject`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'ED_RJ',
        },
        delete: {
            baseURL: `${apiUrl}v1/educator/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'ED_D',
        },
        register: {
            baseURL: `${apiUrl}v1/educator/signup`,
            method: 'POST',
            headers: baseHeader,
        },
        otp: {
            baseURL: `${apiUrl}v1/educator/verify`,
            method: 'POST',
            headers: baseHeader,
        },
    },

    // Specialization APIs
    specialization: {
        getList: {
            baseURL: `${apiUrl}v1/specialization/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SP_L',
        },
        create: {
            baseURL: `${apiUrl}v1/specialization/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'SP_C',
        },
        update: {
            baseURL: `${apiUrl}v1/specialization/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'SP_U',
        },
        delete: {
            baseURL: `${apiUrl}v1/specialization/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'SP_D',
        },
    },

    // Simulation APIs
    simulation: {
        getList: {
            baseURL: `${apiUrl}v1/simulation/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SI_L',
        },
        getById: {
            baseURL: `${apiUrl}v1/simulation/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SI_V',
        },
        create: {
            baseURL: `${apiUrl}v1/simulation/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'SI_C',
        },
        update: {
            baseURL: `${apiUrl}v1/simulation/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'SI_U',
        },
        approve: {
            baseURL: `${apiUrl}v1/simulation/approve`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'SI_AP',
        },
        reject: {
            baseURL: `${apiUrl}v1/simulation/reject`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'SI_RJ',
        },
        approveDelete: {
            baseURL: `${apiUrl}v1/simulation/approve-delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'SI_APD',
        },
        rejectDelete: {
            baseURL: `${apiUrl}v1/simulation/reject-delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'SI_RJD',
        },
        educatorList: {
            baseURL: `${apiUrl}v1/simulation/educator-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SI_ED_L',
        },
        educatorGet: {
            baseURL: `${apiUrl}v1/simulation/educator-get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SI_ED_V',
        },
        educatorRequestDelete: {
            baseURL: `${apiUrl}v1/simulation/educator-request-delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'SI_E_RED',
        },
        studentList: {
            baseURL: `${apiUrl}v1/simulation/student-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SI_ST_L',
        },
        studentGet: {
            baseURL: `${apiUrl}v1/simulation/student-get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SI_ST_V',
        },
        progress: {
            baseURL: `${apiUrl}v1/simulation/progress`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SI_PRO',
        },
    },

    // Task APIs
    task: {
        getList: {
            baseURL: `${apiUrl}v1/task/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'TA_L',
        },
        getById: {
            baseURL: `${apiUrl}v1/task/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'TA_V',
        },
        create: {
            baseURL: `${apiUrl}v1/task/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'TA_C',
        },
        update: {
            baseURL: `${apiUrl}v1/task/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'TA_U',
        },
        delete: {
            baseURL: `${apiUrl}v1/task/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'TA_D',
        },
        educatorList: {
            baseURL: `${apiUrl}v1/task/educator-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'TA_ED_L',
        },
        educatorGet: {
            baseURL: `${apiUrl}v1/task/educator-get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'TA_ED_V',
        },
        studentList: {
            baseURL: `${apiUrl}v1/task/student-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'TA_ST_L',
        },
        studentGet: {
            baseURL: `${apiUrl}v1/task/student-get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'TA_ST_V',
        },
        videoProcess: {
            baseURL: `${apiUrl}v1/task/video-process`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'TA_VP',
        },
    },

    // SubTask APIs
    subtask: {
        getList: {
            baseURL: `${apiUrl}v1/subtask/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STA_L',
        },
        getById: {
            baseURL: `${apiUrl}v1/subtask/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STA_V',
        },
        create: {
            baseURL: `${apiUrl}v1/subtask/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'STA_C',
        },
        update: {
            baseURL: `${apiUrl}v1/subtask/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'STA_U',
        },
        delete: {
            baseURL: `${apiUrl}v1/subtask/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'STA_D',
        },
        educatorList: {
            baseURL: `${apiUrl}v1/subtask/educator-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STA_ED_L',
        },
        educatorGet: {
            baseURL: `${apiUrl}v1/subtask/educator-get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STA_ED_V',
        },
        studentList: {
            baseURL: `${apiUrl}v1/subtask/student-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STA_ST_L',
        },
        studentGet: {
            baseURL: `${apiUrl}v1/subtask/student-get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STA_ST_V',
        },
        videoUpdate: {
            baseURL: `${apiUrl}v1/subtask/video-update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'STA_EDV_U',
        },
    },

    // Task Question APIs
    taskQuestion: {
        getList: {
            baseURL: `${apiUrl}v1/task-question/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'TQ_L',
        },
        create: {
            baseURL: `${apiUrl}v1/task-question/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'TQ_C',
        },
        update: {
            baseURL: `${apiUrl}v1/task-question/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'TQ_U',
        },
        delete: {
            baseURL: `${apiUrl}v1/task-question/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'TQ_D',
        },
        educatorList: {
            baseURL: `${apiUrl}v1/task-question/educator-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'TQ_ED_L',
        },
        studentList: {
            baseURL: `${apiUrl}v1/task-question/student-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'TQ_ST_L',
        },
    },

    // Student SubTask Progress APIs
    subtaskProgress: {
        getList: {
            baseURL: `${apiUrl}v1/subtask-progress/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STSP_L',
        },
        create: {
            baseURL: `${apiUrl}v1/subtask-progress/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'STSP_C',
        },
        complete: {
            baseURL: `${apiUrl}v1/subtask-progress/complete`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'STSP_CPL',
        },
        restart: {
            baseURL: `${apiUrl}v1/subtask-progress/restart`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'STSP_RES',
        },
        access: {
            baseURL: `${apiUrl}v1/subtask-progress/access`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'STSP_ACC',
        },
        studentList: {
            baseURL: `${apiUrl}v1/subtask-progress/student-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STSP_ST_L',
        },
        studentGet: {
            baseURL: `${apiUrl}v1/subtask-progress/student-get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STSP_ST_V',
        },
    },

    // Student Task Question Progress APIs
    taskQuestionProgress: {
        getList: {
            baseURL: `${apiUrl}v1/task-question-progress/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STTQ_L',
        },
        create: {
            baseURL: `${apiUrl}v1/task-question-progress/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'STTQ_C',
        },
        delete: {
            baseURL: `${apiUrl}v1/task-question-progress/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'STTQ_D',
        },
        studentList: {
            baseURL: `${apiUrl}v1/task-question-progress/student-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'STTQ_ST_L',
        },
    },

    // Review APIs
    review: {
        getList: {
            baseURL: `${apiUrl}v1/review/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'RE_L',
        },
        create: {
            baseURL: `${apiUrl}v1/review/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'RE_C',
        },
        update: {
            baseURL: `${apiUrl}v1/review/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'RE_U',
        },
        delete: {
            baseURL: `${apiUrl}v1/review/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'RE_D',
        },
    },

    // Achievement APIs
    achievement: {
        getList: {
            baseURL: `${apiUrl}v1/achievement/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'ACH_L',
        },
        studentList: {
            baseURL: `${apiUrl}v1/achievement/student-list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'ACH_ST_L',
        },
    },

    // Permission & Group APIs
    groupPermission: {
        getList: {
            baseURL: `${apiUrl}v1/group/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'GR_L',
        },
        getById: {
            baseURL: `${apiUrl}v1/group/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'GR_V',
        },
        create: {
            baseURL: `${apiUrl}v1/group/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'GR_C',
        },
        update: {
            baseURL: `${apiUrl}v1/group/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'GR_U',
        },
        getPermissionList: {
            baseURL: `${apiUrl}v1/permission/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'PER_L',
        },
    },

    // Category APIs
    category: {
        getList: {
            baseURL: `${apiUrl}v1/category/list`,
            method: 'GET',
            headers: baseHeader,
        },
        getById: {
            baseURL: `${apiUrl}v1/category/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'CA_V',
        },
    },

    // Service APIs
    service: {
        getList: {
            baseURL: `${apiUrl}v1/service/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'S_L',
        },
        getById: {
            baseURL: `${apiUrl}v1/service/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'S_V',
        },
        create: {
            baseURL: `${apiUrl}v1/service/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'S_C',
        },
        update: {
            baseURL: `${apiUrl}v1/service/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'S_U',
        },
        delete: {
            baseURL: `${apiUrl}v1/service/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'S_D',
        },
    },

    // Server Provider APIs
    serverProvider: {
        autoComplete: {
            baseURL: `${apiUrl}v1/server-provider/auto-complete`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SVP_AU',
        },
        getById: {
            baseURL: `${apiUrl}v1/server-provider/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SVP_V',
        },
        create: {
            baseURL: `${apiUrl}v1/server-provider/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'SVP_C',
        },
        update: {
            baseURL: `${apiUrl}v1/server-provider/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'SVP_U',
        },
        delete: {
            baseURL: `${apiUrl}v1/server-provider/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'SVP_D',
        },
    },

    // DB Config APIs
    dbConfig: {
        create: {
            baseURL: `${apiUrl}v1/db-config/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'DB_C',
        },
        update: {
            baseURL: `${apiUrl}v1/db-config/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'DB_U',
        },
        delete: {
            baseURL: `${apiUrl}v1/db-config/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'DB_D',
        },
        getById: {
            baseURL: `${apiUrl}v1/db-config/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'DB_V_ST',
        },
        getByName: {
            baseURL: `${apiUrl}v1/db-config/get_by_name`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'DB_V_NAME',
        },
        migrate: {
            baseURL: `${apiUrl}v1/db-config/update_tenant_db`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'DB_MIGRATE',
        },
    },

    // File Upload API
    file: {
        upload: {
            baseURL: `${apiUrl}v1/file/upload`,
            method: 'POST',
            headers: multipartFormHeader,
            permissionCode: 'FILE_U',
        },
    },
    settings: {
        getList: {
            baseURL: `${apiTenantUrl}v1/setting/list`,
            method: 'GET',
            headers: baseHeader,
            isRequiredTenantId: true,
            permissionCode: 'SET_L',
        },
        getById: {
            baseURL: `${apiTenantUrl}v1/setting/get/:id`,
            method: 'GET',
            headers: baseHeader,
            isRequiredTenantId: true,
            permissionCode: 'SET_V',
        },
        create: {
            baseURL: `${apiTenantUrl}v1/setting/create`,
            method: 'POST',
            headers: baseHeader,
            isRequiredTenantId: true,
            permissionCode: 'SET_C',
        },
        update: {
            baseURL: `${apiTenantUrl}v1/setting/update`,
            method: 'PUT',
            headers: baseHeader,
            isRequiredTenantId: true,
            permissionCode: 'SET_U',
        },
        delete: {
            baseURL: `${apiTenantUrl}v1/setting/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            isRequiredTenantId: true,
            permissionCode: 'SET_D',
        },
        autocomplete: {
            baseURL: `${apiTenantUrl}v1/setting/auto-complete`,
            method: 'GET',
            headers: baseHeader,
            isRequiredTenantId: true,
        },
        settings: {
            baseURL: `${apiTenantUrl}v1/setting/settings`,
            method: 'GET',
            headers: baseHeader,
            isRequiredTenantId: true,
        },
    },


};

export default apiConfig;
