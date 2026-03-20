import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/status-codes";



export const serviceListEpisodes = async (): Promise<PodcastTransferModel> => {
    
    //define contract
    let responseFormat: PodcastTransferModel = {
        statusCode: 0,
        body: [],
    };
    
    // fetch data
    const data = await repositoryPodcast();
    
    // verify response type
    responseFormat = {
        statusCode: responseFormat.statusCode = data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT,
        body: data
    }
    
    return responseFormat;
}