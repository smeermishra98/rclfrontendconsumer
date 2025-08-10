export const PrefixApi = `${process.env.API_URL}/api/v1/`;
export const PrefixApiBeta = `${process.env.API_URL}/api/beta1/`;
export const PrefixSearch = `${process.env.SEARCH_URL}/api/beta1/`
export const PrefixApiSnowflake = `${process.env.API_URL}/api/snowflake/`

const key = `${process.env.API_URL}`;

const getKey = () => {
    if (key === "https://apidev.redcliffelabs.com") {    //|| key === "https://qa.redcliffelabs.com"
        var razorKey = "rzp_test_kBEHIT9OH5OYyo"
        return razorKey;
    } else {
        var razorKey = "rzp_live_sDovuuBgCu9dw3"
        return razorKey;
    }
}

const agentKey = () => {
    if (key === "https://apidev.redcliffelabs.com") {    //|| key === "https://qa.redcliffelabs.com"
        var agentkey = "a7cf4f03-7184-4546-9331-957d633e2a80"
        return agentkey;
    } else {
        var agentkey = "cde47532-12b7-4124-ad73-008d5fd197ea"
        return agentkey;
    }
}

export const agentKeyChatBot = agentKey();
export const razorKeyNumber = getKey();