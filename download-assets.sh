#!/bin/bash

##############################################################################
# KUAS Website Asset Download Script
#
# This script downloads images and assets from the KUAS website
# (kuas.ac.jp/en) and organizes them into the local /images folder
#
# Usage: ./download-assets.sh
##############################################################################

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Base URL for KUAS website
BASE_URL="https://www.kuas.ac.jp"

# Get the script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
IMAGES_DIR="${SCRIPT_DIR}/images"

# Create subdirectories for organized asset storage
echo -e "${BLUE}Creating organized image directories...${NC}"
mkdir -p "${IMAGES_DIR}"/{banners,logos,social,hero,academics,common,news}

# Function to download a file with error handling
# Args: $1 = URL, $2 = destination path, $3 = description
download_file() {
    local url="$1"
    local dest="$2"
    local desc="$3"

    echo -e "${YELLOW}Downloading: ${desc}...${NC}"

    # Use curl with error handling
    # -s: silent mode
    # -S: show errors
    # -L: follow redirects
    # -o: output file
    # --max-time: connection timeout
    # --retry: number of retry attempts
    # --retry-delay: delay between retries
    if curl -sSL --max-time 30 --retry 3 --retry-delay 2 -o "${dest}" "${url}"; then
        # Check if file was actually downloaded and has content
        if [ -s "${dest}" ]; then
            echo -e "${GREEN}✓ Success: ${desc} saved to ${dest}${NC}"
            return 0
        else
            echo -e "${RED}✗ Failed: Downloaded file is empty for ${desc}${NC}"
            rm -f "${dest}"
            return 1
        fi
    else
        echo -e "${RED}✗ Failed: Could not download ${desc} from ${url}${NC}"
        # Remove partial/failed download
        rm -f "${dest}"
        return 1
    fi
}

# Initialize counters for download statistics
total_downloads=0
successful_downloads=0
failed_downloads=0

##############################################################################
# STEP 1: Download Main Banner Image (Scholarship Page)
##############################################################################
echo -e "\n${BLUE}=== STEP 1: Downloading Main Banner Image ===${NC}"

url="${BASE_URL}/en/assets/img/admission/scholarship/mv.jpg"
dest="${IMAGES_DIR}/banners/scholarship-banner.jpg"
desc="Scholarship page main banner"

download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

##############################################################################
# STEP 2: Download Logos and Branding Assets
##############################################################################
echo -e "\n${BLUE}=== STEP 2: Downloading Logos and Branding ===${NC}"

# Header logo (SVG)
url="${BASE_URL}/en/assets/img/common/logo_header.svg"
dest="${IMAGES_DIR}/logos/logo-header.svg"
desc="Header logo"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

# Footer logo (SVG)
url="${BASE_URL}/en/assets/img/common/logo.svg"
dest="${IMAGES_DIR}/logos/logo-footer.svg"
desc="Footer logo"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

##############################################################################
# STEP 3: Download Social Media Icons
##############################################################################
echo -e "\n${BLUE}=== STEP 3: Downloading Social Media Icons ===${NC}"

# Instagram icon
url="${BASE_URL}/en/assets/img/common/icon_insta.png"
dest="${IMAGES_DIR}/social/instagram-icon.png"
desc="Instagram icon"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

# Facebook icon
url="${BASE_URL}/en/assets/img/common/icon_facebook.svg"
dest="${IMAGES_DIR}/social/facebook-icon.svg"
desc="Facebook icon"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

# LinkedIn icon
url="${BASE_URL}/en/assets/img/common/icon_linkedin.svg"
dest="${IMAGES_DIR}/social/linkedin-icon.svg"
desc="LinkedIn icon"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

# YouTube icon
url="${BASE_URL}/en/assets/img/common/icon_youtube.svg"
dest="${IMAGES_DIR}/social/youtube-icon.svg"
desc="YouTube icon"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

##############################################################################
# STEP 4: Download Hero/Slider Images
##############################################################################
echo -e "\n${BLUE}=== STEP 4: Downloading Homepage Hero Slider Images ===${NC}"

# Download all 8 hero slider images
for i in {1..8}; do
    # Format number with leading zero (01, 02, etc.)
    num=$(printf "%02d" $i)
    url="${BASE_URL}/en/assets/img/top/slide_mv${num}.jpg"
    dest="${IMAGES_DIR}/hero/hero-slide-${i}.jpg"
    desc="Hero slider image ${i}"

    download_file "${url}" "${dest}" "${desc}"
    ((total_downloads++))
    if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi
done

##############################################################################
# STEP 5: Download Academic Program Thumbnails
##############################################################################
echo -e "\n${BLUE}=== STEP 5: Downloading Academic Program Thumbnails ===${NC}"

# Engineering thumbnail
url="${BASE_URL}/en/assets/img/academics/eng/thumb01.jpg"
dest="${IMAGES_DIR}/academics/engineering-undergrad.jpg"
desc="Engineering undergraduate thumbnail"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

# Engineering graduate thumbnail
url="${BASE_URL}/en/assets/img/academics/eng/thumb02.jpg"
dest="${IMAGES_DIR}/academics/engineering-grad.jpg"
desc="Engineering graduate thumbnail"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

# Bioenvironmental Sciences thumbnail
url="${BASE_URL}/en/assets/img/academics/eng/thumb03.jpg"
dest="${IMAGES_DIR}/academics/bioenvironmental.jpg"
desc="Bioenvironmental Sciences thumbnail"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

# Global Business & Economics thumbnail
url="${BASE_URL}/en/assets/img/academics/eng/thumb04.jpg"
dest="${IMAGES_DIR}/academics/business-economics.jpg"
desc="Global Business & Economics thumbnail"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

##############################################################################
# STEP 6: Download Common Assets
##############################################################################
echo -e "\n${BLUE}=== STEP 6: Downloading Common Assets ===${NC}"

# Sitemap icon
url="${BASE_URL}/en/assets/img/common/icon_header_sitemap.svg"
dest="${IMAGES_DIR}/common/sitemap-icon.svg"
desc="Sitemap icon"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

# FAQ sidebar banner
url="${BASE_URL}/en/assets/img/common/img_sidebar_bnr01.jpg"
dest="${IMAGES_DIR}/common/faq-sidebar-banner.jpg"
desc="FAQ sidebar banner"
download_file "${url}" "${dest}" "${desc}"
((total_downloads++))
if [ $? -eq 0 ]; then ((successful_downloads++)); else ((failed_downloads++)); fi

##############################################################################
# STEP 7: Display Download Summary
##############################################################################
echo -e "\n${BLUE}========================================${NC}"
echo -e "${BLUE}   DOWNLOAD SUMMARY${NC}"
echo -e "${BLUE}========================================${NC}"
echo -e "Total files attempted: ${total_downloads}"
echo -e "${GREEN}Successful downloads: ${successful_downloads}${NC}"
echo -e "${RED}Failed downloads: ${failed_downloads}${NC}"

if [ ${failed_downloads} -eq 0 ]; then
    echo -e "\n${GREEN}All assets downloaded successfully! ✓${NC}"
    exit 0
else
    echo -e "\n${YELLOW}Some downloads failed. Please check the errors above.${NC}"
    exit 1
fi
