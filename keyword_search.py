from utils.miner import EnergyPRMiner
from constant.keyword import keywords
from constant.data_source import source_configs

miner = EnergyPRMiner(
    data_dir="./data/AIDev",
    output_dir="./data/output/keyword_search",
    keyword_rules=keywords,
    source_configs=source_configs,
)

manifest = miner.search()