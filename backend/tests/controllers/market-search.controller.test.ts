import type { Request, Response, NextFunction } from 'express';
import { searchMarkets } from '../../src/api/controllers/MarketController';
import * as MarketService from '../../src/services/MarketService';

jest.mock('../../src/services/MarketService');

describe('searchMarkets controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('trims the query and returns paginated search results', async () => {
    const result = { markets: [], total: 0, hasNextPage: false };
    (MarketService.searchMarkets as jest.Mock).mockResolvedValue(result);

    const req = { query: { q: '  Ali vs Frazier ', page: '2', limit: '5' } } as Request;
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    } as unknown as Response;
    const next = jest.fn() as NextFunction;

    await searchMarkets(req, res, next);

    expect(MarketService.searchMarkets).toHaveBeenCalledWith('Ali vs Frazier', {
      page: 2,
      limit: 5,
    });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ ...result, page: 2, limit: 5 });
    expect(next).not.toHaveBeenCalled();
  });

  it('passes validation errors to Express without searching', async () => {
    const req = { query: { q: '   ' } } as Request;
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    } as unknown as Response;
    const next = jest.fn() as NextFunction;

    await searchMarkets(req, res, next);

    expect(MarketService.searchMarkets).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledWith(expect.any(Error));
  });
});
