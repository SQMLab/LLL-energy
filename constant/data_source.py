from config.source_config import SourceConfig

source_configs = [
    SourceConfig(
        filename="all_pull_request.parquet",
        cols_to_search=["title", "body"],
        id_col="id",
        output_name="matched_all_pull_requests",
        file_type="parquet"
    ),
    SourceConfig(
        filename="pull_request.parquet",
        cols_to_search=["title", "body"],
        id_col="id",
        output_name="matched_pull_requests",
        file_type="parquet"
    ),
]