import { requireAuth } from '../middleware/requireAuth.js';
import { Router } from 'express';

import {
  createMedicalRecord,
  deleteMedicalRecord,
  getMedicalRecordsByPet,
  getMedicalRecordById,
  updateMedicalRecord,
} from '../controllers/medicalRecords.controller.js';

const petHistoryRouter = Router({
  mergeParams: true,
});

petHistoryRouter.use(requireAuth);
petHistoryRouter.get(
  '/',
  getMedicalRecordsByPet
);

petHistoryRouter.post(
  '/',
  createMedicalRecord
);

const medicalRecordsRouter = Router();
medicalRecordsRouter.use(requireAuth);
medicalRecordsRouter.delete('/:id', deleteMedicalRecord);

medicalRecordsRouter.get(
  '/:id',
  getMedicalRecordById
);

medicalRecordsRouter.put(
  '/:id',
  updateMedicalRecord
);

export {
  petHistoryRouter,
};

export default medicalRecordsRouter;