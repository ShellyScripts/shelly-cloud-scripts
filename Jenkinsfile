pipeline{
  environment {
    backendVersion = "v.0.0.${BUILD_NUMBER}"
    image="shelly-ml/api-docs"

    registry = "https://repo.infn.dev/"
    registryCredential = "InfinnoDockerRepo"
    repoCredentials = credentials("InfinnoDockerRepo")
    registryHttp = "repo.infn.dev/"

    dockerfilepath = "Dockerfile-docusaurus"

    vm = 'ubuntu@shelly-infino1-eu.shelly.cloud'
    deployPath = '/home/ubuntu/api-docs'

  }
  agent { label 'oracle' }
 
  stages {

    stage('Build Image') {
        steps{
            script {
                sh 'docker buildx use mybuilder'
                sh 'docker buildx build -t $registryHttp$image:$backendVersion --platform=x86_64 -f $dockerfilepath . --push'
            }
        }
    }

    stage('Deploy to VM') {
        steps{
          withCredentials([sshUserPrivateKey(credentialsId: 'ShellySSH', keyFileVariable: 'PK')]) {
            sh """
              ssh -o StrictHostKeyChecking=no -i "$PK" ${vm} '
                cd ${deployPath} &&
                echo "VERSION=v.0.0.${BUILD_NUMBER}" > .env &&
                docker compose pull &&
                docker compose up -d
              '
            """
          }
        }
    }



  }
}
