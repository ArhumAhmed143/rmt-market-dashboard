import { dataService } from '../services/dataService.js';

export const getMarketOverview = async (req, res, next) => {
  try {
    const data = await dataService.getMarketOverview();
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getImportCategories = async (req, res, next) => {
  try {
    const data = await dataService.getImportCategories();
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getTopSuppliers = async (req, res, next) => {
  try {
    const data = await dataService.getTopSuppliers();
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};
