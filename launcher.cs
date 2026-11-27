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
            string python = Path.Combine(dir, @".venv\Scripts\pythonw.exe");
            string script = Path.Combine(dir, "windows_app.py");

            if (!File.Exists(python))
            {
                python = Path.Combine(dir, @".venv\Scripts\python.exe");
            }
            if (!File.Exists(python))
            {
                python = "pythonw.exe";
            }

            ProcessStartInfo psi = new ProcessStartInfo();
            psi.FileName = python;
            psi.Arguments = "\"" + script + "\"";
            psi.WorkingDirectory = dir;
            psi.UseShellExecute = false;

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
