from utils.reader import read_file
from tqdm import tqdm
import requests
import json

# Define file paths
source_file_path = './data/manually_coded_themed_data.csv'
output_file_path = './data/pr_files.json'

# Function to get PR files from GitHub API
def get_pr_files(url):
    response = requests.get(url)
    if response.status_code == 200:
        return response.json()
    else:
        return None

# ensure the output file exists
try:
    with open(output_file_path, 'r') as f:
        pass
except FileNotFoundError:
    with open(output_file_path, 'w') as f:
        json.dump({}, f)

# Get owner, repo, and pr_numbers from themed_data.csv
pr_df = read_file(source_file_path)
with open(output_file_path, 'r') as f:
    existing_data = json.load(f)

# Remove already fetched PRs
ids = set(existing_data.keys())
pr_df = pr_df[~pr_df['id'].astype(str).isin(ids)].reset_index(drop=True)


# Loop through each PR and get call the function
all_pr_files = {}
for index, row in tqdm(pr_df.iterrows(), total=pr_df.shape[0], desc="Fetching"):
    repo_url = row['repo_url']
    pr_number = row['number']
    id = row['id']
    url = repo_url+f'/pulls/{pr_number}/files'
    pr_files = get_pr_files(url)
    if pr_files is not None:
        all_pr_files[id] = pr_files

# Save the collected data to a JSON file
print(f"Total fetched: {len(all_pr_files)}. Saving data to {output_file_path}")
with open(output_file_path, 'w') as f:
    existing_data.update(all_pr_files)
    json.dump(existing_data, f, indent=4)