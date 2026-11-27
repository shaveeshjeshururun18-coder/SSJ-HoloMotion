using System;
using System.Diagnostics;
using System.IO;

class Program
{
    static void Main(string[] args)
    {
        try
        {
            string dir = @"D:\chikkom\AirCommander";
            string pythonw = Path.Combine(dir, @".venv\Scripts\pythonw.exe");
            string python = Path.Combine(dir, @".venv\Scripts\python.exe");
            string script = Path.Combine(dir, "windows_app.py");

            string exe = File.Exists(pythonw) ? pythonw : (File.Exists(python) ? python : "pythonw.exe");

            ProcessStartInfo psi = new ProcessStartInfo();
            psi.FileName = exe;
            psi.Arguments = "\"" + script + "\"";
            psi.WorkingDirectory = dir;
            psi.UseShellExecute = false;
            psi.CreateNoWindow = true;
            psi.WindowStyle = ProcessWindowStyle.Hidden;

            Process.Start(psi);
        }
        catch (Exception ex)
        {
            try
            {
                File.WriteAllText(@"D:\chikkom\launcher_error.log", ex.ToString());
            }
            catch { }
        }
    }
}
