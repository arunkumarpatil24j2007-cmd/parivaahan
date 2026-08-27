import { describe, it, expect } from 'vitest';
import { SERVICES } from '../data/services';

describe('Services Catalog Data Integrity', () => {
  it('contains populated service definitions', () => {
    expect(SERVICES.length).toBeGreaterThanOrEqual(15);
  });

  it('ensures every service has non-empty title, summary, steps, docsNeeded, and valid HTTPS externalUrl', () => {
    SERVICES.forEach(service => {
      expect(service.id).toBeTruthy();
      expect(service.title.trim().length).toBeGreaterThan(0);
      expect(service.summary.trim().length).toBeGreaterThan(0);

      // Asserts non-empty steps
      expect(service.steps).toBeDefined();
      expect(service.steps.length).toBeGreaterThan(0);
      service.steps.forEach(step => {
        expect(step.trim().length).toBeGreaterThan(0);
      });

      // Asserts non-empty docsNeeded
      expect(service.docsNeeded).toBeDefined();
      expect(service.docsNeeded.length).toBeGreaterThan(0);
      service.docsNeeded.forEach(doc => {
        expect(doc.trim().length).toBeGreaterThan(0);
      });

      // Asserts valid HTTPS destination URL
      expect(service.externalUrl).toBeDefined();
      expect(service.externalUrl.startsWith('https://')).toBe(true);
    });
  });

  it('includes key essential parivahan services with correct URLs', () => {
    const dlService = SERVICES.find(s => s.id === 'learners-licence');
    expect(dlService).toBeDefined();
    expect(dlService?.externalUrl).toContain('sarathi.parivahan.gov.in');

    const rcTransfer = SERVICES.find(s => s.id === 'rc-transfer-ownership');
    expect(rcTransfer).toBeDefined();
    expect(rcTransfer?.externalUrl).toContain('parivahan.gov.in');

    const echallan = SERVICES.find(s => s.id === 'echallan-payment');
    expect(echallan).toBeDefined();
    expect(echallan?.externalUrl).toContain('echallan.parivahan.gov.in');

    const nationalPermit = SERVICES.find(s => s.id === 'national-permit');
    expect(nationalPermit).toBeDefined();
    expect(nationalPermit?.externalUrl).toContain('vahan.parivahan.gov.in');
  });
});
