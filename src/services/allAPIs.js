import commonAPI from "./commonAPI";
import { serverURL } from "./serverURL";

//add resume to the server(/resume) - POST -reqBody -its called by steps component
export const addResumeAPI =async(resumeData)=>{
    return await commonAPI('POST',`${serverURL}/resume`,resumeData)
}
//get all history
//add resume to the server(/history) - POST -reqBody -its called by preview component
export const addHistoryAPI =async(resumeData)=>{
    return await commonAPI('POST',`${serverURL}/history`,resumeData)
}

//get resume to the server (/history)-GET- it's called by history component
export const getHistoryAPI =async()=>{
    return await commonAPI('GET',`${serverURL}/history`,{})
}

//delete resume to the server(/history)-delete - -its called by history component
export const deleteHistoryAPI =async(id)=>{
    return await commonAPI('DELETE',`${serverURL}/history/${id}`,{})
}

//get a particular resume to the server (/history)-GET- it's called by history component
export const getAResumeHistoryAPI =async(id)=>{
    return await commonAPI('GET',`${serverURL}/history/${id}`,{})
}
// to update resume

export const updateResumeAPI =async(id,editData)=>{
    return await commonAPI('PUT',`${serverURL}/history/${id}`,editData)
}