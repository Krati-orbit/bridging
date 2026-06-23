import {setGlobalOptions} from "firebase-functions";
import {onCall} from "firebase-functions/v2/https";
import {onDocumentCreated} from "firebase-functions/v2/firestore";
import * as logger from "firebase-functions/logger";
import {initializeApp} from "firebase-admin/app";
import {getFirestore} from "firebase-admin/firestore";

initializeApp();
const db = getFirestore();

setGlobalOptions({ maxInstances: 10 });

/**
 * Handle new user profile creation in Firestore when a user signs up.
 */
// Note: Normally we'd use onUserCreated from auth, but let's use a Firestore trigger 
// for simplicity if they want to manage it via profile collection, 
// OR better yet, an onCall for profile initialization if needed.
// For now, let's stick to an onCall for booking as requested.

export const submitBooking = onCall(async (request) => {
  const data = request.data;
  const auth = request.auth;

  if (!auth) {
    throw new Error("Unauthorized");
  }

  logger.info("Booking request received", {data, uid: auth.uid});

  try {
    const bookingRef = await db.collection("bookings").add({
      ...data,
      userId: auth.uid,
      status: "pending",
      createdAt: new Date().toISOString(),
    });

    return {success: true, bookingId: bookingRef.id};
  } catch (error) {
    logger.error("Booking submission failed", error);
    throw new Error("Internal Server Error");
  }
});

export const toggleWorkerStatus = onCall(async (request) => {
  const {workerId, status} = request.data;
  
  try {
    await db.collection("workers").doc(workerId).update({status});
    return {success: true};
  } catch (error) {
    logger.error("Failed to update worker status", error);
    throw new Error("Update failed");
  }
});
