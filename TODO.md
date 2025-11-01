# TODO: Fix Property Images Visibility in Dashboard

## Steps to Complete
- [x] Update `getLatestProperties` in `lib/appwrite.ts` to convert image file IDs to view URLs
- [x] Update `getProperties` in `lib/appwrite.ts` to convert image file IDs to view URLs
- [x] Update `getPropertyById` in `lib/appwrite.ts` to convert image file IDs to view URLs
- [x] Add error handling in all functions to fall back to original image value if conversion fails
- [x] Test the app to ensure images load correctly (run on device/simulator with seeded or real data)
- [ ] Verify user-uploaded images are stored correctly in the database if issues persist
