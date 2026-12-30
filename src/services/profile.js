import { api } from "./api";

export const getRepo = async (user) => {
    const response = await api.get(`/users/${user}/repos`);
    return response.data;
}

export const getLiked = async (user) => {
    const response = await api.get(`/users/${user}/starred`);
    return response.data;
}

export const getFiles = async (name) => {
    const response = await api.get(`/repos/melihkostk/${name}/contents`);
    return response.data;
}

export const getReadMe = async (name) => {
    const response = await api.get(`/repos/melihkostk/${name}/readme`);
    return response.data;
}

export const getCommits = async (name, page) => {
    const response = await api.get(`/repos/melihkostk/${name}/commits`, {
        params: {
            page,
            per_page: 35
        }
    });
    return response.data;
}

export const getCommitCount = async (name) => {
    const response = await api.get(`/repos/melihkostk/${name}/commits`, {
        params: { per_page: 1 },
    });
    const last = response.headers.link?.match(/[?&]page=(\d+)>; rel="last"/);
    return last ? Number(last[1]) : response.data.length;
};

export const getBranches = async (name) => {
    const response = await api.get(`/repos/melihkostk/${name}/branches`);
    return response.data;
}

export const viewFile = async (name, file) => {
    const response = await api.get(`/repos/melihkostk/${name}/contents/${file}`);
    return response.data;
}

export const getLanguages = async (name) => {
    const response = await api.get(`/repos/melihkostk/${name}/languages`);
    return response.data;
}

export const getTree = async (name, file) => {
    const response = await api.get(`/repos/melihkostk/${name}/git/trees/HEAD:${file}`);
    return response.data;
};

export const starRepo = async (name) => {
    const response = await api.put(`/user/starred/melihkostk/${name}`);
    return response.status;
};

export const unstarRepo = async (name) => {
    const response = await api.delete(`/user/starred/melihkostk/${name}`);
    return response.status;
};

export const updateProfile = async (name, bio, company, location, blog, twitter_username, email) => {
    const response = await api.patch("/user", {
        name,
        bio,
        company,
        location,
        blog,
        twitter_username,
        email
    });
    return response.data;
}

export const getCommitDetail = async (name, sha) => {
    const response = await api.get(`/repos/melihkostk/${name}/commits/${sha}`);
    return response.data;
}

export const getContributors = async (name) => {
    const response = await api.get(`/repos/melihkostk/${name}/contributors`, {
        params: { per_page: 14 },
    });
    return response.data;
}

export const getActivity = async (name) => {
    const response = await api.get(`/repos/melihkostk/${name}/events`);
    return response.data;
}

export const getWatchers = async (name) => {
  const response = await api.get(`/repos/melihkostk/${name}/subscribers`);
  return response.data;
};

export const getStargazers = async (name) => {
    const response = await api.get(`/repos/melihkostk/${name}/stargazers`);
    return response.data;
}