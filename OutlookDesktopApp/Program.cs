using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net.Http;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Newtonsoft.Json;

namespace OutlookDesktopApp
{
    class Program
    {
        private static readonly HttpClient httpClient = new HttpClient();
        private static readonly string API_URL = "http://localhost:5000/api";
        private static bool isRunning = true;
        private static HashSet<string> processedRequests = new HashSet<string>();

        static async Task Main(string[] args)
        {
            Console.OutputEncoding = Encoding.UTF8;
            Console.WriteLine("Desktop App Running...");

            Console.CancelKeyPress += (sender, e) =>
            {
                e.Cancel = true;
                isRunning = false;
            };

            try
            {
                await PollForRequests();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
            }
        }

        static async Task PollForRequests()
        {
            Console.WriteLine("Listening for requests...\n");

            while (isRunning)
            {
                try
                {
                    var response = await httpClient.GetAsync($"{API_URL}/pending-requests");
                    if (response.IsSuccessStatusCode)
                    {
                        var json = await response.Content.ReadAsStringAsync();
                        var pendingResponse = JsonConvert.DeserializeObject<PendingRequestsResponse>(json);

                        if (pendingResponse?.Requests != null)
                        {
                            foreach (var request in pendingResponse.Requests)
                            {
                                if (!processedRequests.Contains(request.Id))
                                {
                                    processedRequests.Add(request.Id);
                                    Console.WriteLine($"New request received: ID={request.Id}");
                                    await ProcessRequest(request);
                                }
                            }
                        }
                    }
                }
                catch (HttpRequestException) { }
                catch (Exception ex)
                {
                    Console.WriteLine($"Error checking requests: {ex.Message}");
                }

                await Task.Delay(2000);
            }
        }

        static async Task ProcessRequest(EmailRequest request)
        {
            try
            {
                Console.WriteLine($"\n========================================");
                Console.WriteLine($"Processing request for: {request.Recipients.Count} recipients");
                Console.WriteLine($"Subject: {request.Subject}");
                Console.WriteLine($"========================================\n");

                string attachmentPath = null;
                if (request.Attachment != null && !string.IsNullOrEmpty(request.Attachment.ServerFileName))
                {
                    attachmentPath = await DownloadAttachment(request.Attachment.ServerFileName);
                    Console.WriteLine($"   📎 Attachment downloaded: {request.Attachment.OriginalFileName}\n");
                }

                // יצירת טיוטה לכל נמען
                for (int i = 0; i < request.Recipients.Count; i++)
                {
                    var recipient = request.Recipients[i];
                    Console.WriteLine($"\n   [{i + 1}/{request.Recipients.Count}] Creating draft for: {recipient}");
                    
                    await CreateOutlookDraft(recipient, request.Subject, request.Body, attachmentPath, request.Attachment?.OriginalFileName);
                    
                    // פתיחת Explorer אחרי הטיוטה הראשונה (אחרי 5 שניות)
                    if (i == 0 && !string.IsNullOrEmpty(attachmentPath) && File.Exists(attachmentPath))
                    {
                        Console.WriteLine($"\n   📁 Opening folder with attachment: {request.Attachment.OriginalFileName}");
                        Console.WriteLine($"   👉 Please drag the file to each Outlook draft\n");
                        
                        try
                        {
                            Process.Start(new ProcessStartInfo
                            {
                                FileName = "explorer.exe",
                                Arguments = $"/select,\"{attachmentPath}\"",
                                UseShellExecute = true
                            });
                            Console.WriteLine($"   ✓ Explorer opened successfully!");
                        }
                        catch (Exception ex)
                        {
                            Console.WriteLine($"   ✗ Failed to open Explorer: {ex.Message}");
                        }
                    }
                }

                await MarkAsProcessed(request.Id);
                Console.WriteLine($"========================================");
                Console.WriteLine($"✅ Request {request.Id} completed!");
                Console.WriteLine($"   {request.Recipients.Count} drafts created successfully");
                Console.WriteLine($"========================================\n");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Error processing request {request.Id}: {ex.Message}\n");
            }
        }

        static async Task CreateOutlookDraft(string recipient, string subject, string body, string attachmentPath, string attachmentFileName)
        {
            try
            {
                // יצירת mailto URI - New Outlook ישמור כטיוטה
                string mailtoUri = $"mailto:{recipient}?subject={Uri.EscapeDataString(subject)}&body={Uri.EscapeDataString(body)}";
                
                // פתיחת Outlook עם טיוטה חדשה
                var psi = new ProcessStartInfo
                {
                    FileName = mailtoUri,
                    UseShellExecute = true,
                    WindowStyle = ProcessWindowStyle.Normal
                };
                
                var process = Process.Start(psi);
                Console.WriteLine($"   ✓ Draft window opened for: {recipient}");
                
                // המתנה של 5 שניות לפני הטיוטה הבאה
                Console.WriteLine($"   ⏳ Waiting 5 seconds before next draft...");
                await Task.Delay(5000);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"   ✗ Error creating draft for {recipient}: {ex.Message}");
            }
        }

        static async Task<string> DownloadAttachment(string serverFileName)
        {
            try
            {
                var response = await httpClient.GetAsync($"{API_URL}/download/{serverFileName}");
                response.EnsureSuccessStatusCode();

                byte[] fileBytes = await response.Content.ReadAsByteArrayAsync();
                string tempPath = Path.Combine(Path.GetTempPath(), serverFileName);

                await File.WriteAllBytesAsync(tempPath, fileBytes);
                Console.WriteLine($"   File downloaded to: {tempPath}");

                return tempPath;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"   Error downloading file: {ex.Message}");
                return null;
            }
        }

        static async Task MarkAsProcessed(string requestId)
        {
            try
            {
                await httpClient.PostAsync($"{API_URL}/mark-processed/{requestId}", null);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"   Error marking request as processed: {ex.Message}");
            }
        }
    }

    public class PendingRequestsResponse
    {
        [JsonProperty("requests")]
        public List<EmailRequest> Requests { get; set; }
    }

    public class EmailRequest
    {
        [JsonProperty("id")]
        public string Id { get; set; }

        [JsonProperty("recipients")]
        public List<string> Recipients { get; set; }

        [JsonProperty("subject")]
        public string Subject { get; set; }

        [JsonProperty("body")]
        public string Body { get; set; }

        [JsonProperty("attachment")]
        public AttachmentInfo Attachment { get; set; }
    }

    public class AttachmentInfo
    {
        [JsonProperty("originalFileName")]
        public string OriginalFileName { get; set; }

        [JsonProperty("serverFileName")]
        public string ServerFileName { get; set; }
    }
}
