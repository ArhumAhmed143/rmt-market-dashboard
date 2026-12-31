import { dataService } from '../services/dataService.js';

export const getDrapRegulatory = async (req, res, next) => {
  try {
    const data = await dataService.getDrapRegulatory();
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getReferenceCountries = async (req, res, next) => {
  try {
    const data = await dataService.getReferenceCountries();
    res.status(200).json({
      success: true,
      data,
      count: data.length,
    });
  } catch (error) {
    next(error);
  }
};
