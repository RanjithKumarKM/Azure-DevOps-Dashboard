from flask import Flask, render_template
import platform
from datetime import datetime

app = Flask(__name__)


@app.route("/")
def home():

    dashboard = {

        "app_name": "Azure DevOps Dashboard",

        "environment": "Development",

        "status": "Running",

        "version": "3.0.0",

        "python_version": platform.python_version(),

        "system": platform.system(),

        "server_time": datetime.now().strftime("%H:%M:%S"),

        "author": "Ranjith Kumar",

        "docker_status": "Ready",

        "terraform_status": "Configured",

        "azure_status": "Connected",

        "kubernetes_status": "Pending",

        "github_status": "Active",

        "pipeline_status": "Coming Soon"

    }

    return render_template(
        "index.html",
        dashboard=dashboard
    )


@app.route("/health")
def health():

    return {

        "status": "healthy"

    }


if __name__ == "__main__":

    app.run(
        debug=True
    )
