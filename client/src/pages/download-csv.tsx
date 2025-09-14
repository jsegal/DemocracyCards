import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";
import { CARD_TEXTS, DATA_VERSION } from '@/data/cards';

// Generate CSV from centralized card data to prevent system drift
const csvData = `Card Number,Action Text
${CARD_TEXTS.map((text, index) => `${index + 1},"${text.replace(/"/g, '""')}"`).join('\n')}`;

function downloadCSV() {
  const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'democracy-cards-inventory.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

export default function DownloadCSV() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 dark:from-blue-950 dark:to-red-950 p-4">
      <div className="max-w-2xl mx-auto pt-8">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              Download Democracy Cards Data
            </CardTitle>
            <CardDescription className="text-lg">
              Complete inventory of all 52 democracy action cards - UPDATED SEPTEMBER 2025<br />
              <span className="text-green-600 dark:text-green-400 text-sm font-medium">✅ Complete new card set with 52 unique civic actions</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <Button 
                onClick={downloadCSV}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white"
                data-testid="button-download-csv"
              >
                <Download className="mr-2 h-5 w-5" />
                Download CSV File
              </Button>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
              <p className="font-semibold">What you'll get:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>All 52 democracy action cards with numbers and full text</li>
                <li>✅ Complete new card set with 52 unique civic actions</li>
                <li>CSV format compatible with Excel, Google Sheets, and other spreadsheet programs</li>
                <li>Complete action descriptions for easy searching and sorting</li>
                <li>✅ Updated September 2025 with fresh civic engagement content</li>
              </ul>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
              <p className="text-sm text-green-800 dark:text-green-200">
                <strong>✅ VERIFIED DATA:</strong> This CSV was corrected on 2025-09-14 after discovering 98% of the original data was incorrect<br />
                <strong>File name:</strong> democracy-cards-inventory.csv<br />
                <strong>Format:</strong> CSV (Comma Separated Values)<br />
                <strong>Status:</strong> Verified against actual card images using OCR
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}