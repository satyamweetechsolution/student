import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';
import studentReducer from "./slices/SignUpSlice";
import studentAuthReducer from "./slices/SignInSlice";
import studentsReducer from "./slices/student/StudentSlice"
import instituteReducer from "./slices/institute/InstituteSlice";
import favoriteInstituteReducer from "./slices/favorites/FavoritesSlice";
import admissionOpenReducer from './slices/admissions/AdmissionsOpenSlice';
import admissionFieldReducer from "./slices/admissions/ApplyAdmissionsSlices"
import admissionFormReducer from "./slices/admissions/AdmissionFormSlices"
import appliedAdmissionReducer from "./slices/admissions/AppliedAdmissionSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    student: studentReducer,
    studentAuth: studentAuthReducer,
    students: studentsReducer,
    institute: instituteReducer,
    favoriteInstitute: favoriteInstituteReducer,
    admissionOpen: admissionOpenReducer,
    admissionField: admissionFieldReducer,
    admissionForm: admissionFormReducer,
    appliedAdmission: appliedAdmissionReducer,
    
  },
});

export default store;
