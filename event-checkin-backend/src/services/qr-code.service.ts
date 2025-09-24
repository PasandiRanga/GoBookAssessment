import { Injectable } from '@nestjs/common';
import * as QRCode from 'qrcode';

@Injectable()
export class QrCodeService {
    async generateQrCode(data: string): Promise<string> {
        try {
            const qrCodeDataURL = await QRCode.toDataURL(data);
            return qrCodeDataURL;
        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            throw new Error('Failed to generate QR code: ' + errorMessage);
        }
    }
}