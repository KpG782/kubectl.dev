export interface JourneySection {
  readonly id: number;
  readonly title: string;
  readonly asciiArt?: string;
  readonly description: string;
  readonly commands?: readonly CommandOutput[];
  readonly skills?: readonly string[];
  readonly stats?: Readonly<Record<string, string | number>>;
}

export interface CommandOutput {
  readonly command: string;
  readonly output: readonly string[];
  readonly description?: string;
}

export const journeyData: readonly JourneySection[] = [
  {
    id: 0,
    title: "Welcome to kubectl.dev",
    asciiArt: `
  ██╗  ██╗ █████╗ ███████╗
  ██║ ██╔╝██╔══██╗██╔════╝
  █████╔╝ ╚█████╔╝███████╗
  ██╔═██╗ ██╔══██╗╚════██║
  ██║  ██╗╚█████╔╝███████║
  ╚═╝  ╚═╝ ╚════╝ ╚══════╝
    `,
    description: "Interactive Kubernetes Terminal Journey",
    stats: {
      "Parts Completed": "3/3",
      "Commands Executed": "25+",
      Deployments: "5",
      Student: "Ken - Container Quest",
    },
    skills: [
      "Minikube cluster management",
      "kubectl command mastery",
      "Pod debugging & shell access",
      "StatefulSet deployments",
      "Service exposure & networking",
      "Cloud-native architecture",
    ],
  },
  {
    id: 1,
    title: "Part 1: Hello Minikube",
    asciiArt: `
  ┌─────────────────────────────┐
  │  HELLO MINIKUBE            │
  │  Starting the Journey       │
  └─────────────────────────────┘
    `,
    description:
      "Learn to deploy and manage a sample application on Kubernetes using Minikube\n\nTutorial: https://kubernetes.io/docs/tutorials/hello-minikube/\nObjective: Deploy and manage sample applications on Kubernetes",
    commands: [
      {
        command: "minikube start",
        output: [
          "minikube v1.32.0 on Windows 11",
          "Automatically selected the docker driver",
          "Starting control plane node minikube in cluster minikube",
          "Pulling base image ...",
          "Creating docker container (CPUs=2, Memory=2200MB) ...",
          "Preparing Kubernetes v1.28.3 on Docker 24.0.7 ...",
          "Configuring bridge CNI (Container Networking Interface) ...",
          "Verifying Kubernetes components...",
          "Enabled addons: storage-provisioner, default-storageclass",
          'Done! kubectl is now configured to use "minikube" cluster',
        ],
        description: "Initialize local Kubernetes cluster",
      },
      {
        command:
          "kubectl create deployment hello-node --image=registry.k8s.io/e2e-test-images/agnhost:2.39 -- /agnhost netexec --http-port=8080",
        output: ["deployment.apps/hello-node created"],
        description: "Create first deployment",
      },
      {
        command: "kubectl get deployments",
        output: [
          "NAME         READY   UP-TO-DATE   AVAILABLE   AGE",
          "hello-node   1/1     1            1           20s",
        ],
      },
      {
        command: "kubectl get pods",
        output: [
          "NAME                          READY   STATUS    RESTARTS   AGE",
          "hello-node-7567d9fdc9-x7zvn   1/1     Running   0          40s",
        ],
      },
      {
        command:
          "kubectl expose deployment hello-node --type=LoadBalancer --port=8080",
        output: ["service/hello-node exposed"],
        description: "Expose deployment as a service",
      },
      {
        command: "minikube service hello-node",
        output: [
          "Starting tunnel for service hello-node.",
          "Opening service default/hello-node in default browser...",
          "http://127.0.0.1:56789",
        ],
      },
    ],
    skills: [
      "Starting Minikube cluster",
      "Creating deployments",
      "Managing pods",
      "Exposing services",
      "Port forwarding",
    ],
  },
  {
    id: 2,
    title: "Part 2: Interactive Shell Access",
    asciiArt: `
  ┌─────────────────────────────┐
  │  SHELL ACCESS              │
  │  kubectl exec Deep Dive     │
  └─────────────────────────────┘
    `,
    description:
      "Master pod debugging by getting shell access to running containers\n\nTutorial: https://kubernetes.io/docs/tasks/debug/debug-application/get-shell-running-container/\nPrerequisites: Minikube cluster running (from Part 1), PowerShell (run as Administrator)",
    commands: [
      {
        command: "kubectl apply -f https://k8s.io/examples/application/shell-demo.yaml",
        output: ["pod/shell-demo created"],
        description: "Create a pod with a container",
      },
      {
        command: "kubectl get pod shell-demo",
        output: [
          "NAME         READY   STATUS    RESTARTS   AGE",
          "shell-demo   1/1     Running   0          10s",
        ],
      },
      {
        command: "kubectl exec -it shell-demo -- /bin/bash",
        output: ["root@shell-demo:/#"],
        description: "Enter interactive shell",
      },
      {
        command: "# Inside the pod:",
        output: [
          "root@shell-demo:/# ls -la",
          "total 80",
          "drwxr-xr-x   1 root root 4096 Nov 23 10:30 .",
          "drwxr-xr-x   1 root root 4096 Nov 23 10:30 ..",
          "drwxr-xr-x   2 root root 4096 Oct 12 00:00 bin",
          "drwxr-xr-x   2 root root 4096 Aug  9 00:00 boot",
          "drwxr-xr-x   5 root root  360 Nov 23 10:30 dev",
          "drwxr-xr-x   1 root root 4096 Nov 23 10:30 etc",
          "",
          "root@shell-demo:/# cat /etc/os-release",
          'PRETTY_NAME="Debian GNU/Linux 12 (bookworm)"',
          'NAME="Debian GNU/Linux"',
          'VERSION_ID="12"',
          "",
          "root@shell-demo:/# exit",
        ],
      },
      {
        command: "kubectl exec shell-demo -- apt-get update",
        output: [
          "Get:1 http://deb.debian.org/debian bookworm InRelease [151 kB]",
          "Get:2 http://deb.debian.org/debian bookworm-updates InRelease [52.1 kB]",
          "Fetched 18.0 MB in 5s (3390 kB/s)",
          "Reading package lists... Done"
        ],
        description: "Run individual commands without opening a shell",
      },
      {
        command: "kubectl delete pod shell-demo",
        output: ['pod "shell-demo" deleted'],
      },
    ],
    skills: [
      "kubectl exec command",
      "Interactive shell sessions",
      "Container debugging",
      "File system navigation",
      "Running commands in pods",
    ],
  },
  {
    id: 3,
    title: "Part 3: WordPress + MySQL StatefulSets",
    asciiArt: `
  ┌─────────────────────────────┐
  │  STATEFUL APPS             │
  │  WordPress + MySQL Stack    │
  └─────────────────────────────┘
    `,
    description:
      "Deploy a WordPress website with a MySQL database on Kubernetes using persistent storage\n\nTutorial: https://kubernetes.io/docs/tutorials/stateful-application/mysql-wordpress-persistent-volume/\nObjective: How to deploy a WordPress website and MySQL database using Minikube\nPrerequisites: Minikube cluster running (from Part 1), PowerShell (run as Administrator)",
    commands: [
      {
        command:
          "kubectl create secret generic mysql-pass --from-literal=password=MySecurePassword123",
        output: ["secret/mysql-pass created"],
        description: "Create MySQL password secret",
      },
      {
        command: "kubectl apply -f mysql-deployment.yaml",
        output: [
          "service/wordpress-mysql created",
          "persistentvolumeclaim/mysql-pv-claim created",
          "deployment.apps/wordpress-mysql created",
        ],
        description: "Deploy MySQL database",
      },
      {
        command: "kubectl apply -f wordpress-deployment.yaml",
        output: [
          "service/wordpress created",
          "persistentvolumeclaim/wp-pv-claim created",
          "deployment.apps/wordpress created",
        ],
        description: "Deploy WordPress application",
      },
      {
        command: "kubectl get pods",
        output: [
          "NAME                               READY   STATUS    RESTARTS   AGE",
          "wordpress-mysql-6c479567b4-zqvnx   1/1     Running   0          2m",
          "wordpress-7b8c6f4d8-lk9jc          1/1     Running   0          90s",
        ],
      },
      {
        command: "kubectl get pvc",
        output: [
          "NAME             STATUS   VOLUME         CAPACITY   ACCESS MODES   AGE",
          "mysql-pv-claim   Bound    pvc-8c9d7f6e   20Gi       RWO            2m",
          "wp-pv-claim      Bound    pvc-1a2b3c4d   20Gi       RWO            90s",
        ],
        description: "View persistent volume claims",
      },
      {
        command: "kubectl get services",
        output: [
          "NAME              TYPE           CLUSTER-IP      EXTERNAL-IP   PORT(S)        AGE",
          "wordpress         LoadBalancer   10.96.45.23     <pending>     80:31234/TCP   90s",
          "wordpress-mysql   ClusterIP      None            <none>        3306/TCP       2m",
        ],
      },
      {
        command: "minikube service wordpress --url",
        output: ["http://192.168.49.2:31234", "WordPress is now accessible!"],
      },
    ],
    skills: [
      "Kubernetes Secrets management",
      "PersistentVolumeClaims",
      "StatefulSet deployments",
      "Multi-tier applications",
      "Database persistence",
      "Service networking",
    ],
  },
  {
    id: 4,
    title: "Journey Complete!",
    asciiArt: `
  ╔═══════════════════════════════════╗
  ║                                   ║
  ║    KUBERNETES MASTERY             ║
  ║                                   ║
  ║    Achievement Unlocked!          ║
  ║                                   ║
  ╚═══════════════════════════════════╝
    `,
    description:
      "Congratulations on completing the Kubernetes terminal journey!",
    stats: {
      "Clusters Created": 1,
      Deployments: 5,
      "Services Exposed": 3,
      "Pods Managed": "10+",
      "Commands Mastered": 25,
    },
    skills: [
      "Minikube cluster setup",
      "kubectl deployment creation",
      "Interactive shell debugging (kubectl exec)",
      "Service exposure & networking",
      "StatefulSet management",
      "Persistent storage with PVCs",
      "Secrets management",
      "Multi-tier application deployment",
      "Cloud-native architecture patterns",
    ],
  },
];

export const getTotalSteps = () => journeyData.length;
export const getSection = (id: number) =>
  journeyData.find((section) => section.id === id);
