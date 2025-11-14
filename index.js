const axios = require("axios");

const AUTH_TOKEN_SEARCH = "c73e2af2-ae43-4a5b-ab2b-37a5878f000c";
const AUTH_TOKEN_UPDATE = "a721c56c-f9b7-4cbc-a098-59bd70727edd";

const USER_SEARCH_URL = "YOUR_USER_SEARCH_URL";
const USER_UPDATE_URL = "YOUR_USER_UPDATE_URL";

// Enter UUIDs here
const UUIDs = [
  "d4917bde-07de-4050-bcfa-b9098a0dc3a4",
  "d4917bde-07de-4050-bcfa-b9098a0dc678"
];

async function processUser(uuid) {
  try {
    // Search User
    const searchPayload = {
      RequestInfo: { auth_token: AUTH_TOKEN_SEARCH },
      uuid: [uuid],
      tenantId: "hp",
      type: "EMPLOYEE"
    };

    const searchResp = await axios.post(USER_SEARCH_URL, searchPayload);
    const user = searchResp.data.user?.[0];

    if (!user) {
      console.log(`${uuid} → User not found`);
      return;
    }

    const originalName = user.name || "";
    const trimmedName = originalName.trim();

    if (originalName !== trimmedName) {
      console.log(`Fixing: "${originalName}" → "${trimmedName}"`);

      // Prepare updated user data
      const updatedUser = { ...user, name: trimmedName };

      const updatePayload = {
        requestInfo: {
          apiId: "ap.public",
          ver: "1",
          action: "POST",
          authToken: AUTH_TOKEN_UPDATE
        },
        user: updatedUser
      };

      // Call Update API
      await axios.post(USER_UPDATE_URL, updatePayload);
      console.log(`Updated user for UUID = ${uuid}`);
    } else {
      console.log(`Clean: No update needed for ${uuid}`);
    }
  } catch (error) {
    console.error(`❌ Error for ${uuid}:`, error.message);
  }
}

async function main() {
  for (const uuid of UUIDs) {
    await processUser(uuid);
  }
}

main();
